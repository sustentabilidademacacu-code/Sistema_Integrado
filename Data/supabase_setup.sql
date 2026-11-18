-- ============================================================================
-- SCRIPT CONSOLIDADO DE BANCO DE DADOS — SMIIC (Cachoeiras de Macacu)
-- Compatível com PostgreSQL 15+ / Supabase
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. TABELA DE SECRETARIAS E ÓRGÃOS MUNICIPAIS
CREATE TABLE IF NOT EXISTS public.secretarias (
  id text PRIMARY KEY,
  nome text NOT NULL,
  cor_identidade text DEFAULT '#022888',
  sigla text,
  telefone_plantao text,
  email_oficial text,
  nome_ponto_focal text,
  telefone_ponto_focal text,
  recursos_estrategicos text
);

INSERT INTO public.secretarias (id, nome, cor_identidade) VALUES
('11111111-1111-1111-1111-111111111111', 'Gabinete', '#f59e0b'),
('22222222-2222-2222-2222-222222222222', 'Secretaria Municipal de Defesa Civil', '#ea580c'),
('33333333-3333-3333-3333-333333333333', 'Secretaria Municipal de Obras Saneamento e Urbanismo', '#2563eb'),
('44444444-4444-4444-4444-444444444444', 'Secretaria Municipal de Assistencia Social e Políticas para Mulher', '#d946ef'),
('55555555-5555-5555-5555-555555555555', 'Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos', '#059669'),
('66666666-6666-6666-6666-666666666666', 'Secretaria Municipal de Meio Ambiente e Bem Estar Animal', '#16a34a'),
('77777777-7777-7777-7777-777777777777', 'Secretaria Municipal de Saúde', '#e11d48'),
('88888888-8888-8888-8888-888888888888', 'AMAE', '#0284c7'),
('99999999-9999-9999-9999-999999999999', 'Secretaria Municipal de Agricultura, Abastecimento e Pesca', '#ca8a04'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Secretaria Municipal de Infraestrutura Governamental', '#b45309'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Secretaria Municipal de Vigilância Sanitária', '#0284c7'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Secretaria Municipal de Educação', '#6366f1')
ON CONFLICT (id) DO NOTHING;

-- 2. TABELA DE SOLICITAÇÃO DE ACESSO E PERFIL DE SERVIDORES
CREATE TABLE IF NOT EXISTS public.solicitacao_acesso (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nome_completo text NOT NULL,
  email_institucional text NOT NULL,
  secretaria_id text,
  senha_provisoria text,
  status text NOT NULL DEFAULT 'analise', -- 'analise' | 'liberado' | 'rejeitado'
  perfil text NOT NULL DEFAULT 'operacional', -- 'operacional' | 'gabinete'
  email_contato text,
  idade integer,
  sexo text,
  justificativa_admin text,
  data_solicitacao timestamp with time zone DEFAULT now(),
  data_analise timestamp with time zone
);

-- 3. TABELA DE CIDADÃOS (MOBILE APP)
CREATE TABLE IF NOT EXISTS public.cidadaos (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  auth_id uuid,
  nome text NOT NULL,
  email text NOT NULL UNIQUE,
  telefone text,
  bairro text,
  ativo boolean DEFAULT true,
  criado_em timestamp with time zone DEFAULT now()
);

-- 4. TABELA DE VULNERABILIDADES (MMVC)
CREATE TABLE IF NOT EXISTS public.vulnerabilidades_mmvc (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nome text,
  categoria text,
  descricao text,
  grau_risco text,
  prioridade_acao text
);

-- 5. TABELA DE OCORRÊNCIAS (CHAMADOS E LAUDOS TÉCNICOS)
CREATE TABLE IF NOT EXISTS public.ocorrencias (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo text,
  categoria text,
  descricao text,
  localidade text,
  bairro text,
  logradouro text,
  numero text,
  prioridade text DEFAULT 'Media',
  prioridade_acao text,
  status text DEFAULT 'Pendente', -- 'Pendente' | 'Em Atendimento' | 'Concluido'
  status_publico text DEFAULT 'Pendente',
  latitude numeric,
  longitude numeric,
  foto_url text,
  vulnerabilidade uuid REFERENCES public.vulnerabilidades_mmvc(id),
  secretaria_id text,
  cidadao_id uuid,
  cidadao_nome text,
  cidadao_telefone text,
  parecer_tecnico text,
  relatorio_resolucao text,
  equipe_responsavel text,
  resolvido_por_nome text,
  resolvido_por_email text,
  resolvido_por_id text,
  resolvido_em timestamp with time zone,
  foto_resolucao_url text,
  data_registro timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now()
);

-- 6. TABELA DE ALERTAS DA DEFESA CIVIL (NÍVEL OPERACIONAL DO MUNICÍPIO)
CREATE TABLE IF NOT EXISTS public.alertas_defesa_civil (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  nivel_cidade text NOT NULL, -- 'Nível 0 - Normalidade' a 'Nível 4 - Emergência'
  tipo_alerta text NOT NULL,
  mensagem text NOT NULL,
  ativo boolean DEFAULT true,
  data_emissao timestamp with time zone DEFAULT now(),
  emissor text,
  emissor_nome text,
  emissor_email text,
  emissor_secretaria text,
  data_encerramento timestamp with time zone,
  encerrado_por text
);

-- 7. TABELA DE ADMINISTRADORES MASTER (/admin)
CREATE TABLE IF NOT EXISTS public.administradores_master (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  username text UNIQUE NOT NULL,
  password text NOT NULL,
  nome_completo text,
  criado_em timestamp with time zone DEFAULT now()
);

-- 8. TABELAS DE TELEMETRIA CLIMÁTICA E IRIF
CREATE TABLE IF NOT EXISTS public.leituras_clima_irif (
  session text PRIMARY KEY,
  nome_escola text,
  temperatura_c numeric,
  temp_score numeric,
  umidade_pct numeric,
  ur_score numeric,
  vento_kmh numeric,
  vento_score numeric,
  ultima_chuva_epoch bigint,
  ultima_chuva_data text,
  leitura_sensor_epoch bigint,
  leitura_sensor_data text,
  dias_sem_chuva integer,
  dias_score numeric,
  fonte text,
  atualizado_em text
);

CREATE TABLE IF NOT EXISTS public.leituras_clima_historico_irif (
  id bigserial PRIMARY KEY,
  session text NOT NULL,
  payload jsonb,
  created_at timestamp with time zone DEFAULT now()
);


-- 9. BUCKET DE FOTOS E POLÍTICAS DE STORAGE (fotos-ocorrencias)
INSERT INTO storage.buckets (id, name, public)
VALUES ('fotos-ocorrencias', 'fotos-ocorrencias', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Permitir leitura publica fotos-ocorrencias" ON storage.objects;
CREATE POLICY "Permitir leitura publica fotos-ocorrencias"
ON storage.objects FOR SELECT TO public
USING (bucket_id = 'fotos-ocorrencias');

DROP POLICY IF EXISTS "Permitir upload publico fotos-ocorrencias" ON storage.objects;
CREATE POLICY "Permitir upload publico fotos-ocorrencias"
ON storage.objects FOR INSERT TO public
WITH CHECK (bucket_id = 'fotos-ocorrencias');

DROP POLICY IF EXISTS "Permitir update publico fotos-ocorrencias" ON storage.objects;
CREATE POLICY "Permitir update publico fotos-ocorrencias"
ON storage.objects FOR UPDATE TO public
USING (bucket_id = 'fotos-ocorrencias');
