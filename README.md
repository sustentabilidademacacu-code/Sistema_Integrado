# SMIIC — Sistema Municipal Integrado de Inteligência Climática
**Prefeitura Municipal de Cachoeiras de Macacu**  
*Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos*

O **SMIIC** é a plataforma integrada de monitoramento climático, prevenção de desastres, emissão de alertas da Defesa Civil e gestão intersetorial de ocorrências do Município de Cachoeiras de Macacu.

---




## Estrutura do Projeto

- **[`frontend_web/`](./frontend_web)**: Portal Web, Sala de Situação (*War Room*), Painel Kanban de Ocorrências, Gráficos Analíticos HexaClima, Radar Meteorológico Ao Vivo, Editor de Fórmula IRIF e Painel Administrativo Master (**Next.js 16 + React 19 + Tailwind CSS v4 + Leaflet + Recharts**).
- **[`mobile_app/`](./mobile_app)**: Aplicativo Mobile Oficial para Android e iOS com módulos dedicados ao **Cidadão** (alertas da Defesa Civil, mapa municipal, abrigos, discagem de emergência e aviso georreferenciado de ocorrências com foto) e ao **Funcionário** (atendimento em campo e emissão de parecer técnico de resolução) (**Expo SDK 57 + React Native 0.86**).
- **[`Data/`](./Data)**: Documentação técnica, scripts SQL e dossiês executivos:
  - [`DOCUMENTO_APRESENTACAO_HOSPEDAGEM_TI.md`](./Data/DOCUMENTO_APRESENTACAO_HOSPEDAGEM_TI.md) — **Documento Principal para Reunião de Infraestrutura e Hospedagem na Prefeitura**.
  - [`Documento_Arquitetura.md`](./Data/Documento_Arquitetura.md) — Dossiê de Arquitetura e Fluxos do Sistema.
  - [`DOCUMENTACAO_PROJETO.md`](./Data/DOCUMENTACAO_PROJETO.md) — Guia de Variáveis de Ambiente e Operação.
  - [`supabase_setup.sql`](./Data/supabase_setup.sql) — Esquema relacional consolidado (PostgreSQL / Supabase).

---

## Como Executar

### 1. Portal Web (`frontend_web`)
```bash
cd frontend_web
npm install
npm run dev
```

### 2. Aplicativo Mobile (`mobile_app`)
```bash
cd mobile_app
npm install
npx expo start
```
