# DOSSIÊ TÉCNICO: ARQUITETURA E FLUXOS (SISTEMA MUNICIPAL INTEGRADO DE INTELIGÊNCIA CLIMÁTICA - SMIIC)
**Município de Cachoeiras de Macacu — Prevenção, Monitoramento Climático e Gestão Intersetorial**

Este documento detalha a arquitetura real e consolidada do **Sistema Municipal Integrado de Inteligência Climática (SMIIC)**, composto pelo **Portal Web / Sala de Situação (`frontend_web`)**, **Rotas de API Backend (`/api/*`)** e **Aplicativo Mobile Oficial (`mobile_app`)**.

---

## 1. CONTEXTO E OBJETIVO PRINCIPAL
O SMIIC foi desenvolvido para eliminar a fragmentação de informações durante eventos climáticos extremos no município de Cachoeiras de Macacu. Ele centraliza dados de telemetria meteorológica, alertas da Defesa Civil, ocorrências georreferenciadas e articulação das 28 secretarias/órgãos municipais em um único ecossistema:
- **Prevenção e Monitoramento:** Acompanhamento de chuvas, vento, temperatura, umidade, radiação UV, qualidade do ar (PM2.5), radar meteorológico ao vivo e cálculo automático do **Índice de Risco de Incêndio Florestal (IRIF)**.
- **Resposta e Auditoria Técnica:** Triagem, geolocalização, gestão em quadro Kanban e emissão de Laudo/Parecer Técnico por parte das secretarias e equipes de campo.

---

## 2. STACK TECNOLÓGICO ATUALIZADO

### 2.1. Portal Web e Sala de Situação (`frontend_web`)
- **Framework:** **Next.js `16.3.5`** (App Router) com **React `19.2.8`** e **Node.js `20+`**.
- **Estilização:** **Tailwind CSS `v4`**.
- **Cartografia Digital:** **Leaflet `1.9.4`** / **React-Leaflet `5.0`** renderizando camadas GeoJSON estáticas oficiais (`bairros.geojson`, `localidades.geojson`, `logradouros.geojson` e `ucs_geojson.geojson`).
- **Gráficos e Relatórios:** **Recharts `3.10.1`** para visualização nativa das séries históricas das estações e geração de relatórios oficiais em PDF via impressão formatada (`window.print()`).

### 2.2. Aplicativo Mobile (`mobile_app`)
- **Framework:** **Expo SDK `57`** + **React Native `0.86.3`** (TypeScript) com **Expo Router**.
- **Recursos Nativos:** `react-native-maps` (polígono oficial de Cachoeiras de Macacu e pinos piscantes por prioridade), `expo-location` (captura de coordenadas GPS), `expo-image-picker` (câmera e galeria) e barra de acessibilidade (alto contraste / escala de fonte).
- **Perfis Integrados:**
  - **Sou Cidadão (`/cidadao`, `/nova-ocorrencia`):** Visualização do nível operacional da cidade, alertas da Defesa Civil, mapa de ocorrências, 14 Pontos de Apoio (abrigos), discagem rápida de emergência (199, WhatsApp Defesa Civil, 193, 192, 190) e envio de avisos de situação com foto e GPS.
  - **Sou Funcionário (`/funcionario`):** Painel de campo restrito a servidores autenticados para consulta de chamados pendentes e registro de **Parecer Técnico de Resolução** (`parecer_tecnico`, `equipe_responsavel`).

### 2.3. Banco de Dados, Autenticação e Armazenamento (PostgreSQL / Supabase)
- **Banco de Dados Relacional (PostgreSQL 15+):**
  - `public.secretarias`: As 28 secretarias e órgãos municipais com cores de identidade.
  - `public.solicitacao_acesso`: Controle de acesso de servidores (`analise`, `liberado`, `rejeitado`), perfil (`gabinete` ou `operacional`) e secretaria vinculada.
  - `public.cidadaos`: Base de cidadãos sincronizada automaticamente com `auth.users` via trigger PL/pgSQL (`handle_new_cidadao_user`).
  - `public.ocorrencias`: Registro unificado de chamados com geolocalização, `foto_url`, status (`Pendente`, `Em Atendimento`, `Concluido`) e auditoria de resolução técnica (`parecer_tecnico`, `equipe_responsavel`, `resolvido_por_nome`, `resolvido_por_email`, `resolvido_em`).
  - `public.alertas_defesa_civil`: Gestão de alertas municipais (Nível 0 a Nível 4) com restrição exclusiva de emissão para operadores da Defesa Civil e log completo de auditoria.
  - `public.administradores_master`: Credenciais de superusuários do painel `/admin`.
  - `public.leituras_clima_irif` & `public.leituras_clima_historico_irif`: Dados telemétricos das estações meteorológicas e escores do IRIF.
- **Armazenamento de Mídia (Supabase Storage):**
  - Bucket `fotos-ocorrencias` para armazenamento das imagens enviadas pelo Aplicativo Mobile.

---

## 3. MÓDULOS E ROTAS DO SISTEMA WEB

| Rota | Perfil de Acesso | Descrição Funcional |
| :--- | :--- | :--- |
| `/` | Público / Login | Tela de autenticação de servidores e formulário de solicitação de nova credencial. |
| `/operacional` | Gabinete (*God View*) / Secretarias | Sala de Situação com mapa interativo, filtro automático por secretaria, barra de Status Operacional da Defesa Civil e cards de IRIF por estação. |
| `/ocorrencias` | Gabinete / Secretarias | Quadro **Kanban** (*Pendentes*, *Em Atendimento*, *Resolvidos*) para despacho e atualização rápida de status. |
| `/historico` | Gabinete / Secretarias | Acervo histórico de todas as ocorrências concluídas e seus respectivos relatórios de solução. |
| `/panorama` | Gabinete / Secretarias | Visão unificada em tempo real dos painéis das estações HexaClima agrupadas por localidade (ativas e em manutenção). |
| `/graficos` | Gabinete / Secretarias | Gráficos analíticos nativos (Chuva, Temperatura, Umidade, Vento, UV/Luz, PM2.5 e Pressão) com exportação oficial para PDF. |
| `/radar` | Gabinete / Secretarias | Centro de Inteligência com Radar Meteorológico Ao Vivo (camadas de Vento, Chuva/Raios, Temperatura e Nuvens via modelo ECMWF/Windy). |
| `/admin` | Super Admin (Master) | Gestão completa de servidores, cidadãos, solicitações pendentes, secretarias e auditoria de ocorrências. |
| `/admin/irif` | Super Admin (Master) | Editor interativo dos pesos e fatores fisiográficos da fórmula do IRIF por estação. |

---

## 4. MATRIZ DE VULNERABILIDADE E NÍVEIS OPERACIONAIS (DEFESA CIVIL)
O estado operacional do município é gerenciado pelo componente `StatusOperacionalManager` (exclusivo para operadores da Secretaria de Defesa Civil) e refletido instantaneamente no Painel Web e no Aplicativo Cidadão:
- **Nível 0 — Normalidade:** Monitoramento de rotina, sem ameaça relevante (Verde).
- **Nível 1 — Atenção:** Possibilidade de chuvas moderadas ou ventos (Amarelo).
- **Nível 2 — Alerta:** Risco moderado de alagamentos ou deslizamentos (Laranja).
- **Nível 3 — Alerta Máximo:** Alto risco de desastre, equipes em capacidade total (Vermelho).
- **Nível 4 — Emergência:** Situação de desastre/calamidade instalada (Roxo).

---

## 5. DIAGRAMAS DE FLUXO DA ARQUITETURA ATUAL

### 5.1. Fluxo de Ocorrências e Resolução Técnica (Cidadão → Sala de Situação → Equipe de Campo)

```mermaid
sequenceDiagram
    autonumber
    actor CID as App Mobile (Cidadão)
    participant STG as Supabase Storage (fotos-ocorrencias)
    participant DB as PostgreSQL (Tabela ocorrencias)
    participant WEB as Sala de Situação Web (/operacional & /ocorrencias)
    actor FUNC as App Mobile (Funcionário Campo)

    CID->>STG: Faz upload da foto do incidente
    STG-->>CID: Retorna URL pública (foto_url)
    CID->>DB: INSERT ocorrência (GPS, Categoria, Localidade, Prioridade, Secretaria Destino)
    
    WEB->>DB: Lê ocorrências ativas (Auto-refresh / Filtro por Secretaria)
    DB-->>WEB: Retorna chamados pendentes e plota no Mapa Leaflet / Kanban
    
    FUNC->>DB: Consulta chamados pendentes da sua Secretaria
    FUNC->>DB: UPDATE status = 'Concluido' + Parecer Técnico + Equipe Responsável
    DB-->>WEB: Move ocorrência para o Acervo (/historico) e atualiza indicadores
```

### 5.2. Fluxo de Emissão de Alertas da Defesa Civil

```mermaid
sequenceDiagram
    autonumber
    actor DC as Operador Defesa Civil (Painel Web)
    participant DB as PostgreSQL (alertas_defesa_civil)
    actor POP as App Mobile (Cidadão)

    DC->>DB: Desativa alerta anterior (registra data_encerramento e encerrado_por)
    DC->>DB: INSERT novo alerta (Nível 0 a 4, Título, Mensagem, Auditoria do Emissor)
    POP->>DB: Consulta alerta ativo ao abrir o Mapa Cidadão
    DB-->>POP: Exibe banner colorido com Nível da Cidade e mensagem oficial da Defesa Civil
```
