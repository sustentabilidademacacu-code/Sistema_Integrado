# Documentação Técnica e Operacional: Sistema Integrado (SMIIC)

Este arquivo reúne as informações essenciais sobre a configuração do projeto **SMIIC (Sistema Municipal Integrado de Inteligência Climática)**, incluindo variáveis de ambiente para o Portal Web (`frontend_web`) e Aplicativo Mobile (`mobile_app`), estrutura de bancos de dados e instruções de execução e deploy.

> **Atenção de Segurança:** Nunca publique chaves privadas (`SUPABASE_SERVICE_ROLE_KEY` ou `GOOGLE_PRIVATE_KEY`) em repositórios públicos. Configure-as exclusivamente em arquivos `.env.local` (ignorados pelo Git) ou no painel de variáveis de ambiente do servidor/hospedagem.

---

## 1. Estrutura do Monorepo

O repositório `Sistema_Integrado` está organizado nos seguintes diretórios principais:
- **`frontend_web/`**: Aplicação Web e Backend API desenvolvida em **Next.js 16.3.5 + React 19 + Tailwind CSS v4 + Leaflet + Recharts**.
- **`mobile_app/`**: Aplicativo Mobile multiplataforma (Android / iOS) desenvolvido em **Expo SDK 57 + React Native 0.86.3 (TypeScript)**.
- **`Data/`**: Documentação oficial de arquitetura, requisitos de hospedagem para a Prefeitura, scripts SQL (`supabase_setup.sql`) e bases de referência.
- **`scratch/`**: Scripts utilitários de diagnóstico, migração e sincronização do banco PostgreSQL.

---

## 2. Variáveis de Ambiente

### 2.1. Portal Web (`frontend_web/.env.local`)
Para rodar o Portal Web localmente ou em produção (Vercel / VPS / Servidor da Prefeitura), configure as seguintes variáveis:

- **`NEXT_PUBLIC_SUPABASE_URL`**
  - **Valor Atual (Banco Operacional Principal):** `https://kheeajpqhwlyaqdsyvtn.supabase.co`
  - **Observação:** Existe também a instância secundária de telemetria climática (`https://oawsmfizeeabuipxekci.supabase.co`), utilizada na rota `/api/get-clima` para leitura da tabela `leituras_clima_irif`.

- **`NEXT_PUBLIC_SUPABASE_ANON_KEY`**
  - **Descrição:** Chave pública anônima (`anon`) do projeto Supabase para autenticação e leitura segura via RLS.

- **`SUPABASE_SERVICE_ROLE_KEY`**
  - **Descrição:** Chave administrativa (`service_role`) do Supabase. **Obrigatória** para o funcionamento das rotas `/api/admin/*` (aprovação de servidores, criação manual de contas, redefinição de senhas e exclusão de registros).

- **`GOOGLE_SHEET_ID`** *(Opcional — Integração BI / Planilha)*
  - **Valor:** `1Hr05c-CAloZXVD3s-tc5QDhPnGjDptZJwHjGtEBcyB0`

- **`GOOGLE_SERVICE_ACCOUNT_EMAIL`** *(Opcional — Integração BI / Planilha)*
  - **Valor:** `robo-api@smiic-clima.iam.gserviceaccount.com`

- **`GOOGLE_PRIVATE_KEY`** *(Opcional — Integração BI / Planilha)*
  - **Descrição:** Chave privada da Service Account do Google Cloud para a rota `/api/sync-clima`.

### 2.2. Aplicativo Mobile (`mobile_app/.env`)
- **`EXPO_PUBLIC_SUPABASE_URL`**: `https://kheeajpqhwlyaqdsyvtn.supabase.co`
- **`EXPO_PUBLIC_SUPABASE_ANON_KEY`**: Chave pública `anon` correspondente ao banco operacional.

---

## 3. Acesso ao Painel Administrativo Master (`/admin`)

As credenciais do Painel de Gestão de Acessos (`/admin`) são validadas no servidor pela rota `/api/admin/login` consultando a tabela `public.administradores_master`:
- **Usuário:** `Sustentabilidade_SIMIIC`
- **Perfil:** Administrador Master (aprova cadastros de servidores, gerencia secretarias, cidadãos, ocorrências e acessa o editor da fórmula IRIF em `/admin/irif`).

---

## 4. Como Executar o Projeto Localmente

### 4.1. Portal Web (`frontend_web`)
```bash
cd frontend_web
npm install
npm run dev
```
Acesse `http://localhost:3000`.

Para compilar e rodar em servidor de produção (VPS / Servidor da Prefeitura):
```bash
cd frontend_web
npm install
npm run build
npm run start
```

### 4.2. Aplicativo Mobile (`mobile_app`)
```bash
cd mobile_app
npm install
npx expo start
```
Use o aplicativo **Expo Go** no Android/iOS para ler o QR Code, ou pressione `w` para abrir a versão Web.
