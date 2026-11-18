# Dossiê Técnico de Arquitetura e Requisitos de Hospedagem — SMIIC
**Sistema Municipal Integrado de Inteligência Climática**  
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

---

## 1. Visão Geral Executiva (O que é o Projeto)

O **SMIIC (Sistema Municipal Integrado de Inteligência Climática)** é a plataforma oficial de monitoramento climático preventivo, gestão intersetorial de incidentes e comunicação de alertas da Defesa Civil do Município de Cachoeiras de Macacu.

O sistema é composto por **três pilares integrados**:
1. **Portal Web e Sala de Situação (`frontend_web`)**: Painel georreferenciado em tempo real ("War Room" / *God View* para o Gabinete e painéis dedicados para as **28 Secretarias e Órgãos Municipais**), contendo:
   - Mapa interativo com camadas cartográficas oficiais do município (Bairros, Localidades, Logradouros e Unidades de Conservação em GeoJSON);
   - Emissão e auditoria de **Alertas da Defesa Civil** (Nível 0 - Normalidade até Nível 4 - Emergência);
   - Gestão de ocorrências em quadro **Kanban** (*Pendente → Em Atendimento → Concluído*) com emissão de Laudo/Parecer Técnico;
   - Cálculo dinâmico e editor de pesos do **IRIF (Índice de Risco de Incêndio Florestal)**;
   - Gráficos analíticos nativos das estações meteorológicas municipais (**HexaClima / Exaclima**), Panorama de Estações e **Radar Meteorológico Ao Vivo (Windy / ECMWF)**;
   - Painel Administrativo Master (`/admin`) para controle de acesso de servidores, cidadãos, secretarias e auditoria.
2. **Backend / API Integrada (`frontend_web/src/app/api`)**: Rotas de servidor integradas ao próprio Next.js responsáveis por autenticação administrativa, aprovação/gestão de usuários, agregação pluviométrica (24h/7d), sincronização com a API externa das estações meteorológicas e exportação de dados para BI (CSV/Planilhas).
3. **Aplicativo Mobile Oficial (`mobile_app`)**: Aplicativo multiplataforma (**Android e iOS**, desenvolvido em React Native / Expo) com duplo perfil de acesso:
   - **Módulo Cidadão**: Recebimento de alertas ativos da Defesa Civil em tempo real, mapa de incidentes no município, lista de **14 Pontos de Apoio / Abrigos Municipais**, discagem rápida de emergência (199, WhatsApp Plantão Defesa Civil, 193, 192, 190) e envio de **Avisos de Situação georreferenciados** (com captura automática de GPS e envio de foto).
   - **Módulo Funcionário (Campo)**: Acesso autenticado para equipes de rua consultarem chamados atribuídos à sua secretaria e registrarem o **Parecer Técnico de Resolução** diretamente do local da ocorrência.

---

## 2. Arquitetura Funcional do Sistema

```mermaid
flowchart TB
    subgraph Clientes["Camada de Acesso (Clientes)"]
        WEB["🖥️ Painel Web / Sala de Situação<br/>(Next.js 16 + React 19 + Leaflet)"]
        APP_CID["📱 App Mobile — Cidadão<br/>(Expo / React Native)"]
        APP_FUNC["👷 App Mobile — Servidor de Campo<br/>(Expo / React Native)"]
    end

    subgraph Hospedagem["Camada de Aplicação e Dados (Alvo da Hospedagem)"]
        NEXT_API["⚙️ Servidor Web & Rotas de API<br/>(Node.js 20+ / Next.js App Router)"]
        PG[("🗄️ Banco de Dados Relacional<br/>PostgreSQL 15+ (RLS + Triggers)")]
        AUTH["🔐 Serviço de Autenticação<br/>(Supabase Auth / JWT)"]
        STORAGE["🖼️ Armazenamento de Arquivos<br/>(Object Storage / Bucket: fotos-ocorrencias)"]
    end

    subgraph Externos["Integrações Externas (Saída HTTPS)"]
        HEXA["📡 API Estações HexaClima / Exaclima<br/>(hexacloud.com.br)"]
        WINDY["🌧️ Radar Meteorológico<br/>(Embed Windy / Modelo ECMWF)"]
        SHEETS["📊 Google Sheets API (Opcional)<br/>(Exportação BI / Backup)"]
    end

    WEB <-->|HTTPS / JSON| NEXT_API
    WEB <-->|Consultas & Auth| PG
    WEB <-->|Login JWT| AUTH
    APP_CID <-->|Alertas, Mapa e Envio de Chamados| PG
    APP_CID -->|Upload de Fotos de Ocorrências| STORAGE
    APP_FUNC <-->|Triagem e Parecer Técnico| PG
    APP_FUNC <-->|Login JWT| AUTH
    NEXT_API <-->|Service Role / Admin| PG
    NEXT_API <-->|Gestão de Contas| AUTH
    NEXT_API -->|Coleta Telemetria JSON| HEXA
    NEXT_API -->|Sincronização BI| SHEETS
    WEB -->|Iframe Meteorológico| WINDY
```

---

## 3. Especificação Tecnológica Completa (Stack Atual)

Abaixo estão listadas todas as tecnologias utilizadas pelo projeto e que precisam ser suportadas pelo ambiente de hospedagem:

| Camada | Tecnologia / Versão | Função no Sistema |
| :--- | :--- | :--- |
| **Frontend Web & SSR** | **Next.js `16.3.5`** + **React `19.2.8`** | Renderização do Portal Web, Sala de Situação, Mapas, Gráficos e Painel Admin. |
| **Runtime do Servidor Web** | **Node.js `20.x LTS`** (ou `22.x LTS`) | Execução do servidor Next.js (`next start` ou modo *Standalone* em Docker) e rotas `/api/*`. |
| **Mapas e Geoprocessamento** | **Leaflet `1.9.4`** + **React-Leaflet `5.0`** | Renderização de camadas GeoJSON estáticas (`bairros`, `localidades`, `logradouros`, `ucs_geojson` — ~10,3 MB). |
| **Visualização de Dados** | **Recharts `3.10.1`** + **Tailwind CSS `v4`** | Gráficos nativos de telemetria climática e geração de relatórios impressos/PDF. |
| **Aplicativo Mobile** | **Expo SDK `57`** + **React Native `0.86.3`** | Aplicativo nativo para Android e iOS (`expo-location`, `expo-image-picker`, `react-native-maps`). |
| **Banco de Dados** | **PostgreSQL `15+`** (`pg` / Supabase) | Armazenamento relacional de ocorrências, alertas, secretarias, usuários, cidadãos e leituras climáticas. |
| **Autenticação** | **Supabase Auth (GoTrue / JWT)** | Controle de sessão de servidores municipais, cidadãos e aprovação administrativa via *Service Role Key*. |
| **Armazenamento de Mídia** | **Supabase Storage (S3-Compatible)** | Bucket público/autenticado (`fotos-ocorrencias`) para fotos anexadas pelos cidadãos e equipes técnicas. |
| **Processamento Python (Opcional)** | **Python `3.11+` (Render)** | Execução de rotinas analíticas, automações de banco, modelos preditivos e ingestão avançada de dados climáticos. |

### 3.1. Como Funcionam as Imagens e a Geolocalização na Arquitetura Atual
* **Armazenamento de Imagens (`fotos-ocorrencias`):**
  * O Aplicativo Mobile já comprime automaticamente as fotos tiradas pelo cidadão (`quality: 0.7`, gerando arquivos leves de ~300 KB a 500 KB) e envia direto para o bucket `fotos-ocorrencias` no **Supabase Storage**.
  * No **Plano Supabase Pro**, estão inclusos **100 GB de armazenamento** e **250 GB de tráfego**, o que comporta **mais de 200.000 fotos de ocorrências** sem necessidade de contratar servidores extras de imagem.
* **Geolocalização e Mapas (Web e Mobile):**
  * **Captura de Coordenadas GPS:** É feita diretamente pelo chip GPS do celular do cidadão (`expo-location`) e enviada como latitude/longitude numérica para o PostgreSQL (custo zero de API).
  * **Mapas no Portal Web (`frontend_web`):** Utiliza **Leaflet + OpenStreetMap** e arquivos cartográficos `.geojson` locais (~10,3 MB) hospedados junto ao front-end. **Não possui custo por visualização**.
  * **Mapas no Aplicativo Mobile (`mobile_app`):** No iOS utiliza o Apple Maps nativo (gratuito) e no Android utiliza o Google Maps SDK (`react-native-maps`), que requer apenas uma chave `Google Maps API Key` vinculada à conta Google Cloud da Prefeitura (coberta pela franquia gratuita mensal do Google para apps móveis).

### Estrutura do Banco de Dados (Tabelas Ativas)
1. `public.secretarias`: Cadastro das 28 secretarias/órgãos municipais e cores de identidade visual.
2. `public.solicitacao_acesso`: Controle de servidores municipais, vínculo com secretaria, perfil (`gabinete` ou `operacional`), status (`analise`, `liberado`, `rejeitado`) e auditoria de aprovação.
3. `public.cidadaos`: Cadastro de cidadãos sincronizado automaticamente via *Trigger PL/pgSQL* (`handle_new_cidadao_user`) com a tabela `auth.users`.
4. `public.ocorrencias`: Chamados georreferenciados contendo categoria, descrição, localidade, bairro, coordenadas GPS, prioridade, `foto_url`, `status`, e campos de auditoria técnica (`parecer_tecnico`, `equipe_responsavel`, `resolvido_por_nome`, `resolvido_por_email`, `resolvido_em`).
5. `public.alertas_defesa_civil`: Alertas emitidos pela Defesa Civil Municipal (Nível 0 a Nível 4), com registro de auditoria de quem emitiu e quem encerrou.
6. `public.administradores_master`: Credenciais de superusuário do Painel de Controle de Acessos (`/admin`).
7. `public.vulnerabilidades_mmvc`: Categorias da Matriz Municipal de Vulnerabilidade Climática.
8. `public.leituras_clima_irif` e `public.leituras_clima_historico_irif`: Séries temporais e pontuações calculadas das estações meteorológicas municipais.

---

## 4. Requisitos de Infraestrutura e Dimensionamento

Caso o sistema seja hospedado em servidor próprio da Prefeitura (On-Premises) ou em VPS dedicada contratada pelo Município, estes são os requisitos técnicos:

### 4.1. Requisitos de Hardware (Servidor / Máquina Virtual)
* **Cenário 1 — Aplicação Web na Prefeitura + Banco em Nuvem (Supabase):**
  * **Sistema Operacional:** Ubuntu Server 22.04 LTS ou 24.04 LTS (64-bit) / Debian 12
  * **Processador (CPU):** 2 vCPUs
  * **Memória RAM:** 4 GB RAM
  * **Armazenamento (Disco):** 40 GB SSD
* **Cenário 2 — Tudo Unificado no Mesmo Servidor (Next.js + Supabase Self-Hosted via Docker ou PostgreSQL + Storage):**
  * **Sistema Operacional:** Ubuntu Server 22.04 LTS ou 24.04 LTS (64-bit) com **Docker** e **Docker Compose**
  * **Processador (CPU):** 4 vCPUs
  * **Memória RAM:** 8 GB RAM (recomendado para rodar os containers do Supabase Self-Hosted + Next.js com folga durante picos de crise climática)
  * **Armazenamento (Disco):** 100 GB a 200 GB SSD NVMe (devido ao armazenamento contínuo de fotos de ocorrências e histórico de telemetria a cada 15 min)

### 4.2. Requisitos de Rede, Domínio e Segurança
1. **Subdomínio Institucional (`.gov.br`)**:
   * Sugestão: `smiic.cachoeirasdemacacu.rj.gov.br` ou `clima.cachoeirasdemacacu.rj.gov.br`.
   * Apontamento DNS (Registro `A` ou `CNAME`) para o servidor de produção.
2. **Certificado SSL / HTTPS Obrigatório (Porta 443)**:
   * **Crítico:** Os navegadores modernos e os sistemas Android/iOS **bloqueiam** a captura de GPS (`navigator.geolocation`) e chamadas do Aplicativo Mobile se o servidor não tiver HTTPS válido. Pode ser configurado gratuitamente via **Let's Encrypt (Certbot / Nginx / Caddy)**.
3. **Conectividade de Saída (Outbound HTTPS - Porta 443)**:
   * O servidor precisa ter permissão de saída para a internet para consultar a API das estações meteorológicas (`https://hexacloud.com.br/json_api/...`) e serviços do Google/Supabase.

> **ATENÇÃO CRÍTICA PARA A REUNIÃO (Disponibilidade em Crises Climáticas):**  
> O SMIIC é um sistema de **gestão de emergências e desastres**. Se o servidor ficar fisicamente dentro do prédio da Prefeitura (On-Premises) e uma tempestade severa derrubar a energia elétrica ou o link de fibra óptica do prédio, **a Sala de Situação e o Aplicativo Cidadão sairão do ar exatamente no momento em que a Defesa Civil mais precisa deles**. Por isso, recomenda-se fortemente que a hospedagem ocorra em **Datacenter em Nuvem (VPS Nacional ou PaaS)** ou que o prédio possua gerador + link redundante.

---

## 5. Comparativo das Opções de Hospedagem para Decisão da Prefeitura

| Critério | Opção A: Nuvem Pro Atual (Supabase Pro + Vercel Pro + Render) | Opção B: Pacote Único em Nuvem Corporativa (Microsoft Azure / AWS / VPS Nacional) ⭐ *1 Só Empresa/Fatura* | Opção C: Servidor Próprio Interno (Datacenter da Prefeitura) |
| :--- | :--- | :--- | :--- |
| **Como funciona** | Mantém toda a estrutura atual já validada (Supabase Pro para Banco/Fotos + Vercel Pro para Web + Render para serviços Python). | **Concentra TUDO em 1 única empresa/fatura** (ex: **Microsoft Azure** ou **Locaweb/Hostinger Cloud**): Site Web + Python + Banco PostgreSQL Geográfico (PostGIS) + Imagens. | Instala o sistema em máquina virtual dentro do servidor físico da Prefeitura. |
| **Esforço de Migração do Código** | **Zero** (tudo continua funcionando exatamente como já está hoje, sem risco de quebra). | **Baixo** (usando container Docker com Supabase Self-Hosted na Azure/VPS, o código Web e Mobile não muda — altera-se apenas a URL no `.env`). | **Médio** (requer configuração de rede interna, IP fixo, firewall, NAT e Docker pela TI). |
| **Capacidade de Imagens e Dados** | **100 GB de fotos** (>200 mil ocorrências) + **8 GB de banco PostgreSQL** + backups diários automáticos. | **100 GB a 500 GB SSD** + Banco PostgreSQL com extensão geográfica **PostGIS** + backups automáticos em um único painel. | Limitado ao disco disponibilizado no servidor local da Prefeitura. |
| **Faturamento / Pagamento** | Cartão em Dólar (~US$ 52/mês somados). | **1 única Nota Fiscal Nacional em Reais (BRL)** (via contrato Microsoft Azure Governo ou provedor Cloud nacional, ~R$ 90 a R$ 250/mês para 1 sistema, ou ~R$ 315 a R$ 575/mês para pacote multissistemas). | **Custo mensal zero** de hospedagem externa. |
| **Resiliência em Tempestades** | **Altíssima** (Datacenters globais redundantes; nunca cai se faltar luz na cidade). | **Altíssima** (Datacenter Tier III/IV no Brasil fora da zona de chuva local). | **Risco Alto** se houver queda de energia ou internet no prédio da Prefeitura. |
| **Manutenção pela TI Municipal** | **Nenhuma** (backups, SSL, CDN e segurança 100% automáticos). | **Muito Baixa** (gerenciado em 1 único painel centralizado). | Alta (gerenciar hardware, energia, link, firewall e backups). |

### 5.1. Detalhamento de Custos: Assinatura Microsoft Azure (Pacote Multissistemas para a Prefeitura)
Caso a Prefeitura opte por uma **Assinatura Institucional Microsoft Azure** (Região *Brazil South — São Paulo*), a mesma assinatura permite hospedar o **SMIIC** e **outros sistemas da Secretaria** (como o *Universidade Sustentável*, APIs em Python e novos portais) sem pagar servidores adicionais por projeto:

| Recurso Microsoft Azure | O que atende na Prefeitura | Especificação | Custo Estimado (BRL) |
| :--- | :--- | :--- | :--- |
| **Azure App Service Plan (Linux B2 / P0v3)** | Hospeda o **SMIIC Web (Next.js)** + **Backend Python** + **outros portais da Secretaria** (até 5 a 10 aplicações no mesmo plano). | 2 vCPUs, 4 GB RAM, HTTPS/TLS nativo, domínios `.gov.br`. | **R$ 160 a R$ 280 / mês** |
| **Azure Database for PostgreSQL (Flexible Server)** | Banco de dados relacional e geográfico (**PostGIS nativo**) para o SMIIC e demais sistemas. | 2 vCPUs, 4 GB RAM, 32–64 GB SSD, Backup automático. | **R$ 140 a R$ 250 / mês** |
| **Azure Blob Storage (Hot Tier)** | Armazenamento de todas as fotos das ocorrências do App Mobile e documentos/PDFs. | **100 GB a 500 GB** redundantes. | **R$ 15 a R$ 45 / mês** |
| **Notificações Push (Expo / Firebase / Azure)** | Disparo de alertas da Defesa Civil para celulares Android e iOS. | Até 1 milhão de envios/mês gratuitos. | **R$ 0,00 (Gratuito)** |
| **TOTAL ASSINATURA MULTISSISTEMAS AZURE** | **SMIIC Completo + Novos Projetos da Secretaria** | **Datacenter Oficial no Brasil (São Paulo)** | **~R$ 315 a R$ 575 / mês** |

---

## 5.2. Especificação Oficial de Cibersegurança e Conformidade (TLS, RLS, JWT e LGPD)

O sistema e o aplicativo SMIIC já foram construídos seguindo os padrões de segurança exigidos para sistemas governamentais (**e-PING / Governo Digital / ANPD**):

1. **TLS 1.3 (Transport Layer Security / HTTPS):** Criptografia de ponta a ponta em trânsito (256 bits) entre o Aplicativo Mobile, o Portal Web e o Banco de Dados.
2. **RLS (Row Level Security — Segurança em Nível de Linha):** Políticas de segurança ativas diretamente no motor do banco PostgreSQL, garantindo que usuários externos nunca alterem registros internos ou de terceiros.
3. **Autenticação JWT (JSON Web Tokens) & Hash Bcrypt:** Senhas criptografadas com *bcrypt* e sessões validadas por tokens assinados digitalmente, com segregação estrita entre chave pública (`ANON_KEY`) e chave administrativa de servidor (`SERVICE_ROLE_KEY` isolada em rotas *Server-Side* `/api/admin/*`).
4. **Assinatura Criptográfica Nativa (Android Keystore & Apple Distribution Certificate):** Gerenciada via *Expo Application Services (EAS)*, garantindo autenticidade contra adulteração do pacote instalável (`.AAB` / `.IPA`).
5. **Relatório de Impacto à Proteção de Dados (RIPD / LGPD):** Conformidade com os **Arts. 7º, III, VII e 23 da Lei Federal nº 13.709/2018 (LGPD)** (execução de políticas públicas de defesa civil e proteção à vida), com coleta mínima de dados e GPS restrito ao momento de uso voluntário do aplicativo.

---

## 6. Oficialização do Sistema, Respaldo Jurídico e Lojas de Aplicativos (Google e Apple)

Para que o sistema e o **Aplicativo SMIIC** sejam oficializados com **total segurança jurídica** para a Prefeitura, para a Secretaria e para o desenvolvedor responsável, os seguintes requisitos institucionais e legais devem ser atendidos:

### 6.1. Enquadramento Jurídico e Isenção de Socorro Emergencial
* **Natureza do Aplicativo (Ciência Cidadã e Apoio Comunitário):** Juridicamente, o SMIIC **NÃO substitui o 199 (Defesa Civil) nem o 193 (Corpo de Bombeiros)**. Trata-se de uma ferramenta de **mapeamento colaborativo, prevenção e triagem administrativa**.
* **Travas Legais Implementadas no Sistema:**
  1. O formulário de envio no aplicativo exige aceite expresso do cidadão (*checkbox* obrigatório) declarando ciência de que o canal **não aciona resgate ou viaturas de socorro imediato**, exibindo botão de discagem rápida para emergências no topo da tela.
  2. Foi implementada a página pública oficial de **Política de Privacidade, Proteção de Dados (LGPD — Art. 7º, III e Art. 23 da Lei nº 13.709/2018) e Termos de Uso** na rota `/privacidade`, incluindo advertência legal contra trotes e falsos alarmes (Art. 340 do Código Penal).

### 6.2. Autorizações e Documentos que a Prefeitura Precisa Fornecer
1. **Ofício / Termo de Autorização Governamental:** Documento timbrado assinado pelo Secretário (ou Prefeito) autorizando o responsável técnico a operar o sistema, utilizar o Brasão Oficial do Município e publicar o aplicativo nas lojas em nome da Prefeitura Municipal de Cachoeiras de Macacu.
2. **E-mail Institucional Oficial (`@cachoeirasdemacacu.rj.gov.br`):** Criação de e-mail oficial (ex: `smiic@cachoeirasdemacacu.rj.gov.br`) para titularidade das contas na Vercel, Supabase, Render, Google Play Console e Apple Developer.
3. **Subdomínio Oficial (`.rj.gov.br`):** Apontamento DNS (ex: `smiic.cachoeirasdemacacu.rj.gov.br`), indispensável para que o Google Play e a Apple validem automaticamente que o aplicativo e sua Política de Privacidade (`/privacidade`) pertencem ao Governo Municipal.
4. **Contas Institucionais nas Lojas Oficiais (CNPJ + D-U-N-S):**
   * **Google Play Store (Android):** Conta institucional no *Google Play Console* (taxa única vitalícia de **US$ 25,00**) validada com o CNPJ da Prefeitura e o domínio `.rj.gov.br`.
   * **Apple App Store (iOS / iPhone):** Conta institucional no *Apple Developer Program* (anuidade de US$ 99,00, **com isenção de 100% da taxa para órgãos governamentais** via *Apple Gov Fee Waiver*, exigindo o código gratuito **D-U-N-S** vinculado ao CNPJ da Prefeitura).
5. **Portaria ou Decreto Municipal de Instituição do SMIIC (Recomendado):** Ato normativo oficializando o SMIIC como plataforma municipal de monitoramento climático e estabelecendo a competência exclusiva da Defesa Civil para alteração dos Níveis Operacionais (Nível 0 a Nível 4).

### 6.3. Exemplos Reais de Prefeituras com Aplicativos Climáticos / Defesa Civil em Conta Própria nas Lojas
Diversas Prefeituras brasileiras — incluindo municípios vizinhos no Estado do Rio de Janeiro — publicam seus sistemas de monitoramento climático e Defesa Civil diretamente em **conta própria do Município** (garantindo o Selo Oficial de Governo na loja e soberania dos dados):
* **Prefeitura de Niterói (RJ):** Aplicativo **`Alerta DCNIT`** (Secretaria Municipal de Defesa Civil e Geotecnia de Niterói) — monitoramento meteorológico, pluviômetros e alertas oficiais.
* **Prefeitura da Cidade do Rio de Janeiro (RJ):** Aplicativo **`COR.Rio`** (`br.rio.prefeitura.cor.rio`, publicado pela IPLANRIO / Centro de Operações Rio) — integra o *Alerta Rio*, radar meteorológico, estágios operacionais da cidade e relato cidadão de alagamentos e quedas de árvores.
* **Prefeitura de Belo Horizonte (MG):** Aplicativo **`Defesa Civil - SIMDEC BH`** (publicado pela PBH / Prodabel).
* **Prefeitura de Sorocaba (SP):** Aplicativo **`Defesa Civil Sorocaba`** (publicado diretamente por *MUNICIPIO DE SOROCABA*).
* **Prefeitura de Ouro Preto (MG):** Aplicativo **`Defesa Civil Ouro Preto`** (mapeamento de áreas de risco e envio de ocorrências).

### 6.4. Diferença Estratégica: "Sistema Próprio Municipal (SMIIC)" vs. "Software Alugado de Terceiros"
Quando uma Prefeitura contrata uma empresa privada que coloca um aplicativo na conta da própria empresa, trata-se de um **aluguel de software genérico de prateleira (SaaS)** vendido para dezenas de prefeituras (como sistemas de protocolo/ouvidoria geral), onde a Prefeitura paga mensalidades elevadas (R$ 8.000 a R$ 30.000/mês) e **perde o sistema caso o contrato se encerre**.

O **SMIIC**, ao contrário, é um **Patrimônio Tecnológico Próprio de Cachoeiras de Macacu**, já 100% desenvolvido internamente na Secretaria e calibrado especificamente para a realidade científica do município (integração nativa com as estações escolares *HexaClima*, fórmula local de risco de incêndio *IRIF*, malha de 61 localidades rurais, 36 bairros e Unidades de Conservação locais). Por isso, a Prefeitura precisa contratar apenas a **Assinatura de Nuvem (Supabase/Vercel ou Microsoft Azure)** e abrir sua **conta institucional oficial na Google Play e Apple**, economizando mais de R$ 100 mil/ano aos cofres públicos.

### 6.5. Registro Oficial de Propriedade Intelectual da Prefeitura (INPI) e Proteção contra Cópia por Terceiros
Por integrar 28 Secretarias Municipais e possuir metodologia científica própria (IRIF + MMVC), entregar o sistema a uma empresa privada geraria o risco de terceiros copiarem a arquitetura concebida pela Prefeitura para revendê-la a outros municípios. Para blindar o projeto como patrimônio de Cachoeiras de Macacu:
1. **Registro de Programa de Computador no INPI (Lei Federal nº 9.609/1998):** Registro eletrônico oficial (sistema *e-Software* do Governo Federal, taxa única de R$ 185,00 com validade de 50 anos) tendo o **Município de Cachoeiras de Macacu (CNPJ)** como Titular Patrimonial e a **servidora desenvolvedora como Autora Intelectual** através do resumo criptográfico *Hash SHA-512* do código-fonte.
2. **Decreto Municipal de Instituição Intersetorial:** Publicação no Diário Oficial instituindo o SMIIC como plataforma oficial do Município, definindo as atribuições da Secretaria de Sustentabilidade, da Defesa Civil e das demais pastas, e vedando a apropriação ou comercialização de sua arquitetura por terceiros *(minuta completa disponível em `Data/REGISTRO_PROPRIEDADE_INTELECTUAL_INPI_E_DECRETO.md`)*.

### 6.6. Contratação de "VPS Global Multissistemas da Secretaria" (Alta Capacidade para 5 Anos — SMIIC + Todos os Projetos Futuros)
Para evitar a burocracia de abrir um novo processo administrativo a cada novo sistema criado pela pasta e garantir que nunca falte espaço para fotos, mapas pesados de geoprocessamento, PDFs e vídeos (como os da *Universidade Sustentável*), o **Termo de Referência (TR)** foi estruturado como uma **Infraestrutura Global de Alta Capacidade da Secretaria** (via Dispensa de Licitação — Art. 75, II da Lei nº 14.133/2021):
* **Dimensionamento Robusto (Horizonte de 5 Anos para 15+ Sistemas):**
  * **Processador:** **8 a 16 vCPUs** dedicadas de alta performance;
  * **Memória RAM:** **32 GB a 64 GB de RAM DDR4/DDR5**;
  * **Armazenamento Total:** **1 TB (1.000 GB) a 2 TB (2.000 GB) em SSD NVMe + Storage Expansível** (cabem mais de **2 milhões de fotos de ocorrências**, centenas de aulas/documentos da *Universidade Sustentável*, mapas de satélite/GeoJSON pesados e dezenas de bancos de dados), com cláusula de **expansão elástica sem desligar o servidor**.
  * **Custo Estimado:** Mesmo nessa configuração de altíssimo porte corporativo (~R$ 450 a R$ 950/mês, ou ~R$ 5.400 a R$ 11.400/ano), o valor anual fica **5 vezes abaixo do limite legal da Dispensa de Licitação** (que é de R$ 59.906,02/ano)!
* **Como todos os projetos convivem na mesma VPS sem custo extra:**
  1. **Múltiplos Front-ends e Back-ends:** O painel visual da VPS (*Coolify / Easypanel / Docker*) permite conectar vários repositórios do seu GitHub (ex: *SMIIC*, *Universidade Sustentável*, novos portais e APIs em Python/Node.js), dando um link exclusivo (`https://...`) para cada projeto dentro da mesma VPS!
  2. **Múltiplos Bancos de Dados Inclusos (Zero Supabase):** Dentro do mesmo **PostgreSQL (gratuito)** instalado na VPS, você pode criar quantos bancos de dados separados quiser (`db_smiic`, `db_universidade_sustentavel`, `db_novo_projeto`), totalmente isolados um do outro e sem pagar nenhum centavo a mais.
* **Termo de Referência Global Pronto:** A minuta completa do TR já redigida com esse dimensionamento robusto para toda a Secretaria encontra-se em `Data/TERMO_DE_REFERENCIA_HOSPEDAGEM_LEI_14133.md`.

---

## 7. Roteiro de Perguntas e Alinhamento para a Reunião de Amanhã

Para fechar todas as definições técnicas e institucionais na reunião:

1. **Aprovação do Plano Nuvem Pro (Opção A):** Podemos seguir com a assinatura do **Supabase Pro (US$ 25/mês) + Vercel Pro (US$ 20/mês) + Render Python (US$ 7/mês)** para garantir 100 GB de fotos, alta disponibilidade em tempestades e zero retrabalho de migração?
2. **E-mail e Subdomínio `.rj.gov.br`:** A TI pode criar o e-mail institucional `smiic@cachoeirasdemacacu.rj.gov.br` e apontar o subdomínio `smiic.cachoeirasdemacacu.rj.gov.br` para o portal?
3. **Abertura das Contas Google Play e Apple:** Quem será o ponto focal administrativo da Prefeitura para fornecer o cartão CNPJ, solicitar o número D-U-N-S e assinar o Ofício de Autorização Governamental exigido pelas lojas?
4. **Validação da Página `/privacidade` (LGPD e Termos de Uso):** Validar se a Procuradoria/TI deseja acrescentar algum telefone ou e-mail específico da Ouvidoria/Encarregado de Dados (DPO) da Prefeitura na página `/privacidade`.
