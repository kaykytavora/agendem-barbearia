BEGIN;

-- A coluna também é usada pelo script de combinações em supabase/sql.
ALTER TABLE public.agendamentos ADD COLUMN IF NOT EXISTS grupo_id uuid;

CREATE FUNCTION public.desempenho_barbearia(p_barbearia uuid, p_mes date)
RETURNS TABLE (
    mes date, cortes bigint, atendimentos bigint, cancelamentos bigint,
    clientes_novos bigint, clientes_recorrentes bigint, selos bigint,
    clientes_com_selos bigint, resgates bigint, premios_entregues bigint,
    profissionais jsonb, servicos jsonb
)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = ''
AS $$
DECLARE
    v_mes date;
    v_mes_anterior date;
    v_fim timestamptz;
BEGIN
    IF NOT public.user_is_admin_of_barbearia(p_barbearia) THEN
        RAISE EXCEPTION 'Somente o dono pode consultar o desempenho da barbearia.' USING ERRCODE = '42501';
    END IF;

    IF p_mes IS NULL OR NOT isfinite(p_mes) THEN
        RAISE EXCEPTION 'Informe um mês válido.' USING ERRCODE = '22023';
    END IF;

    v_mes := date_trunc('month', p_mes::timestamp)::date;
    v_mes_anterior := (v_mes - interval '1 month')::date;
    v_fim := (v_mes + interval '1 month') AT TIME ZONE 'America/Sao_Paulo';

    RETURN QUERY
    WITH periodos AS (
        SELECT m AS mes,
               m::timestamp AT TIME ZONE 'America/Sao_Paulo' AS inicio,
               (m + interval '1 month') AT TIME ZONE 'America/Sao_Paulo' AS fim
        FROM (VALUES (v_mes_anterior), (v_mes)) AS meses(m)
    ), movimento AS (
        SELECT p.mes, a.id, COALESCE(a.grupo_id, a.id) AS visita, a.status, a.funcionario_id,
               a.servico_id, s.nome AS servico,
               (lower(s.nome) ~ '(^|[^[:alnum:]])(cortes?|degrad[eê])([^[:alnum:]]|$)'
                OR lower(s.nome) ~ '^\s*cabelo\s*(\+|$)'
                OR lower(c.nome) IN ('corte', 'cortes') OR lower(c2.nome) IN ('corte', 'cortes')) IS TRUE AS corte
        FROM periodos p
        JOIN public.agendamentos a ON a.barbearia_id = p_barbearia
            AND a.data_hora >= p.inicio AND a.data_hora < p.fim
        JOIN public.servicos s ON s.id = a.servico_id AND s.barbearia_id = p_barbearia
        LEFT JOIN public.categorias_servicos c ON c.id = s.categoria_id
        LEFT JOIN public.categorias_servicos c2 ON c2.id = s.categoria_id_2
        WHERE a.status IN ('finalizado', 'cancelado')
    ), totais AS (
        SELECT m.mes,
               count(*) FILTER (WHERE m.status = 'finalizado' AND m.corte) AS cortes,
               count(DISTINCT m.visita) FILTER (WHERE m.status = 'finalizado') AS atendimentos,
               count(DISTINCT m.visita) FILTER (WHERE m.status = 'cancelado') AS cancelamentos,
               count(s.agendamento_id) AS selos,
               count(DISTINCT s.cliente_id) AS clientes_com_selos
        FROM movimento m
        LEFT JOIN public.selos_agendamento s ON s.agendamento_id = m.id AND s.barbearia_id = p_barbearia
            AND m.status = 'finalizado'
        GROUP BY m.mes
    ), por_profissional AS (
        SELECT m.mes, m.funcionario_id AS id, count(*) FILTER (WHERE m.corte) AS cortes,
               count(DISTINCT m.visita) AS atendimentos
        FROM movimento m
        WHERE m.status = 'finalizado'
        GROUP BY m.mes, m.funcionario_id
    ), por_servico AS (
        SELECT m.mes, m.servico_id AS id, m.servico AS nome, count(*) AS realizados
        FROM movimento m
        WHERE m.status = 'finalizado'
        GROUP BY m.mes, m.servico_id, m.servico
    ), historico AS (
        SELECT COALESCE(a.grupo_id, a.id) AS visita, a.data_hora, a.user_id::text AS conta,
               NULLIF(a.cliente_telefone, '') AS telefone
        FROM public.agendamentos a
        WHERE a.barbearia_id = p_barbearia AND a.status = 'finalizado' AND a.data_hora < v_fim
    ), contas_por_telefone AS (
        -- Liga agendamentos sem login à conta quando o telefone identifica uma única conta.
        SELECT h.telefone, min(h.conta) AS conta
        FROM historico h
        WHERE h.telefone IS NOT NULL AND h.conta IS NOT NULL
        GROUP BY h.telefone
        HAVING count(DISTINCT h.conta) = 1
    ), visitas AS (
        SELECT COALESCE(h.conta, t.conta, h.telefone) AS cliente, min(h.data_hora) AS data_hora
        FROM historico h
        LEFT JOIN contas_por_telefone t ON t.telefone = h.telefone
        WHERE h.conta IS NOT NULL OR h.telefone IS NOT NULL
        GROUP BY COALESCE(h.conta, t.conta, h.telefone), h.visita
    ), primeiras_visitas AS (
        SELECT v.cliente, min(v.data_hora) AS primeira
        FROM visitas v
        GROUP BY v.cliente
    ), clientes_por_mes AS (
        SELECT p.mes, v.cliente, pv.primeira < p.inicio OR count(*) > 1 AS recorrente
        FROM periodos p
        JOIN visitas v ON v.data_hora >= p.inicio AND v.data_hora < p.fim
        JOIN primeiras_visitas pv ON pv.cliente = v.cliente
        GROUP BY p.mes, p.inicio, v.cliente, pv.primeira
    )
    SELECT p.mes, COALESCE(t.cortes, 0), COALESCE(t.atendimentos, 0), COALESCE(t.cancelamentos, 0),
           (SELECT count(*) FROM clientes_por_mes c WHERE c.mes = p.mes AND NOT c.recorrente),
           (SELECT count(*) FROM clientes_por_mes c WHERE c.mes = p.mes AND c.recorrente),
           COALESCE(t.selos, 0), COALESCE(t.clientes_com_selos, 0),
           (SELECT count(*) FROM public.resgates_selos r WHERE r.barbearia_id = p_barbearia
               AND r.criado_em >= p.inicio AND r.criado_em < p.fim),
           (SELECT count(*) FROM public.resgates_selos r WHERE r.barbearia_id = p_barbearia
               AND r.entregue_em >= p.inicio AND r.entregue_em < p.fim),
           COALESCE((
               SELECT jsonb_agg(jsonb_build_object(
                   'id', f.id, 'nome', COALESCE(f.nome, 'Sem profissional vinculado'),
                   'dono', COALESCE(f.is_owner, false) OR COALESCE(f.nivel = 'dono', false),
                   'cortes', r.cortes, 'atendimentos', r.atendimentos
               ) ORDER BY r.cortes DESC, r.atendimentos DESC, f.nome, f.id)
               FROM por_profissional r
               LEFT JOIN public.funcionarios f ON f.id = r.id AND f.barbearia_id = p_barbearia
               WHERE r.mes = p.mes
           ), '[]'::jsonb),
           COALESCE((
               SELECT jsonb_agg(jsonb_build_object('id', s.id, 'nome', s.nome, 'realizados', s.realizados)
                   ORDER BY s.realizados DESC, s.nome, s.id)
               FROM por_servico s WHERE s.mes = p.mes
           ), '[]'::jsonb)
    FROM periodos p
    LEFT JOIN totais t ON t.mes = p.mes
    ORDER BY p.mes DESC;
END;
$$;

REVOKE ALL ON FUNCTION public.desempenho_barbearia(uuid, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.desempenho_barbearia(uuid, date) TO authenticated;

COMMIT;