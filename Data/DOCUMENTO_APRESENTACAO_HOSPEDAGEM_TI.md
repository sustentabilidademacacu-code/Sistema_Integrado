# NOTA TÉCNICA DE INFRAESTRUTURA: REQUISITOS TECNOLÓGICOS, CIBERSEGURANÇA, OFICIALIZAÇÃO E CENÁRIOS DE HOSPEDAGEM — SMIIC
**Sistema Municipal Integrado de Inteligência Climática (SMIIC)**  
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

---

## 1. VISÃO GERAL INSTITUCIONAL DO SISTEMA

O **SMIIC (Sistema Municipal Integrado de Inteligência Climática)** constitui a plataforma governamental de monitoramento climático preventivo, gestão intersetorial de incidentes e comunicação de alertas da Defesa Civil do Município de Cachoeiras de Macacu.

A arquitetura do sistema estrutura-se em **três módulos integrados**:
1. **Portal Web e Sala de Situação (`frontend_web`)**: Painel georreferenciado em tempo real (*War Room* / visão global para o Gabinete e painéis setoriais para as **28 Secretarias e Órgãos Municipais**), contemplando:
   - Mapa interativo com camadas cartográficas oficiais do Município (Bairros, Localidades, Logradouros e Unidades de Conservação em formato GeoJSON);
   - Emissão e trilha de auditoria de **Alertas da Defesa Civil** (Nível 0 - Normalidade até Nível 4 - Emergência);
   - Gestão de ocorrências em quadro **Kanban** (*Pendente → Em Atendimento → Concluído*) com registro de Parecer Técnico de Resolução;
   - Cálculo dinâmico e calibração de pesos do **IRIF (Índice de Risco de Incêndio Florestal)**;
   - Gráficos analíticos nativos das estações meteorológicas municipais (**HexaClima / Exaclima**), Panorama de Estações e **Radar Meteorológico Ao Vivo (Modelo ECMWF / Windy)**;
   - Painel Administrativo Master (`/admin`) para controle de acesso de servidores, cidadãos, secretarias e auditoria operacional.
2. **Backend / API Integrada (`frontend_web/src/app/api`)**: Rotas de servidor integradas em Next.js responsáveis por autenticação administrativa, aprovação e gestão de credenciais, agregação pluviométrica (24h/7d), sincronização com a API externa das estações meteorológicas e exportação de dados para BI (CSV).
3. **Aplicativo Mobile Oficial (`mobile_app`)**: Aplicativo multiplataforma (**Android e iOS**, desenvolvido em React Native / Expo) com duplo perfil de acesso:
   - **Módulo Cidadão**: Recebimento de alertas ativos da Defesa Civil em tempo real, mapa de incidentes no território municipal, relação de **14 Pontos de Apoio / Abrigos Municipais**, discagem rápida de emergência (199, Plantão Defesa Civil, 193, 192, 190) e envio de **Avisos de Situação georreferenciados** (com captura de GPS e evidência fotográfica).
   - **Módulo Servidor (Campo)**: Acesso autenticado para equipes operacionais consultarem chamados atribuídos à respectiva secretaria e registrarem o **Parecer Técnico de Resolução** diretamente em campo.

---

## 2. ARQUITETURA FUNCIONAL E ESPECIFICAÇÃO TECNOLÓGICA

```mermaid
flowchart TB
    subgraph Clientes["Camada de Acesso (Clientes)"]
        WEB["Painel Web / Sala de Situação (Next.js 16 + React 19 + Leaflet)"]
        APP_CID["App Mobile — Cidadão (Expo / React Native)"]
        APP_FUNC["App Mobile — Servidor de Campo (Expo / React Native)"]
    end

    subgraph Hospedagem["Camada de Aplicação e Dados (Alvo da Hospedagem)"]
        NEXT_API["Servidor Web e Rotas de API (Node.js 20+ / Next.js + Python 3.11+)"]
        PG[("Banco de Dados Relacional e Geográfico PostgreSQL 15+ (PostGIS + RLS)")]
        AUTH["Serviço de Autenticação (JWT / Controle de Sessão)"]
        STORAGE["Armazenamento de Arquivos e Imagens (SSD / Object Storage)"]
    end

    subgraph Externos["Integrações Externas (Saída HTTPS)"]
        HEXA["API Estações HexaClima / Exaclima (hexacloud.com.br)"]
        WINDY["Radar Meteorológico (Embed Windy / Modelo ECMWF)"]
    end

    WEB <-->|HTTPS / JSON| NEXT_API
    WEB <-->|Consultas e Auth| PG
    APP_CID <-->|Alertas, Mapa e Envio de Chamados| PG
    APP_CID -->|Upload de Fotos de Ocorrências| STORAGE
    APP_FUNC <-->|Triagem e Parecer Técnico| PG
    NEXT_API <-->|Operações Administrativas| PG
    NEXT_API -->|Coleta Telemetria JSON| HEXA
    WEB -->|Iframe Meteorológico| WINDY
```

| Camada | Tecnologia / Versão | Função no Sistema |
| :--- | :--- | :--- |
| **Frontend Web & SSR** | **Next.js `16.3.5`** + **React `19.2.8`** | Renderização do Portal Web, Sala de Situação, Mapas, Gráficos e Painel Admin. |
| **Runtime de Servidor** | **Node.js `20.x LTS`** + **Python `3.11+`** | Execução do servidor Next.js, rotas `/api/*`, rotinas analíticas e geoprocessamento. |
| **Mapas e Geoprocessamento** | **Leaflet `1.9.4`** + **React-Leaflet `5.0`** | Renderização de camadas GeoJSON oficiais (`bairros`, `localidades`, `logradouros`, `ucs_geojson`). |
| **Visualização de Dados** | **Recharts `3.10.1`** + **Tailwind CSS `v4`** | Gráficos nativos de telemetria climática e geração de relatórios oficiais em PDF. |
| **Aplicativo Mobile** | **Expo SDK `57`** + **React Native `0.86.3`** | Aplicativo nativo para Android e iOS (`expo-location`, `expo-image-picker`, `react-native-maps`). |
| **Banco de Dados Geográfico** | **PostgreSQL `15+` com `PostGIS`** | Armazenamento relacional e espacial de ocorrências, alertas, secretarias, usuários e leituras climáticas. |
| **Autenticação e Segurança** | **JWT + Bcrypt + Row Level Security (RLS)** | Controle de sessão de servidores e cidadãos, criptografia TLS 1.3 e segregação de privilégios. |
| **Armazenamento de Mídia** | **Object Storage / Disco SSD Local** | Repositório (`fotos-ocorrencias`) para imagens anexadas pelos cidadãos e equipes técnicas. |

---

## 3. DIMENSIONAMENTO DE INFRAESTRUTURA (ESCOPO GLOBAL DA SECRETARIA — HORIZONTE DE 5 ANOS)

Visando atender aos princípios da eficiência e economicidade (Art. 5º da Lei Federal nº 14.133/2021), o dimensionamento de infraestrutura contempla uma **Cloud VPS Multissistemas de Alta Capacidade**, apta a hospedar simultaneamente o **SMIIC**, a plataforma **Universidade Sustentável**, rotinas de **Ciência de Dados e Geoprocessamento em Python** e os demais sistemas atuais e futuros da Secretaria:

* **Processamento (CPU):** 8 a 16 vCPUs dedicadas de alta performance (arquitetura x86_64);
* **Memória Principal (RAM):** 32 GB a 64 GB de Memória RAM DDR4/DDR5;
* **Armazenamento Rápido:** 1 TB (1.000 GB) a 2 TB (2.000 GB) em SSD NVMe + *Block/Object Storage* com suporte a expansão elástica sem indisponibilidade (comportando milhões de registros fotográficos, vídeos/materiais didáticos, bases cartográficas e múltiplos bancos de dados);
* **Banco de Dados e Ambientes Inclusos:** Linux Ubuntu Server LTS com gerenciador de containers (*Docker / Coolify / Easypanel*), SGBD **PostgreSQL 15+ com extensão geográfica PostGIS** nativamente instalada (permitindo múltiplos bancos isolados sem custo adicional de licenciamento), Node.js 20+ e Python 3.11+;
* **Rede, Domínios e Segurança:** Endereço IPv4 público fixo incluso, suporte a múltiplos domínios e subdomínios, certificados SSL/TLS 1.3 (HTTPS) automáticos e rotina de backups/snapshots semanais e diários.

> **Nota Técnica de Resiliência Operacional:** Por tratar-se de plataforma crítica de monitoramento de desastres e apoio à Defesa Civil, a hospedagem em Datacenter externo (Tier III ou superior) previne a inoperância do sistema em cenários nos quais tempestades severas ocasionem interrupção de energia elétrica ou de conectividade física na sede administrativa municipal.

---

## 4. COMPARATIVO DE CENÁRIOS DE HOSPEDAGEM

| Critério Técnico e Administrativo | Cenário A: Cloud VPS Global Multissistemas (Contratação via Termo de Referência — Lei 14.133/2021) | Cenário B: Nuvem Corporativa Pública (Microsoft Azure / AWS — Pacote Multissistemas) | Cenário C: Nuvem Gerenciada (Supabase Pro + Vercel Pro + Render) |
| :--- | :--- | :--- | :--- |
| **Modelo Operacional** | Contratação de 1 Servidor Virtual Dedicado (Cloud VPS de 32–64 GB RAM e 1–2 TB SSD) em provedor nacional com PostgreSQL/PostGIS, Web, Python e Imagens inclusos no próprio servidor. | Assinatura institucional unificada (Região *Brazil South — São Paulo*) contemplando *App Service*, *Azure PostgreSQL (PostGIS)* e *Blob Storage*. | Manutenção das plataformas PaaS/BaaS atuais mediante upgrade para planos profissionais. |
| **Escopo de Atendimento** | **Global para a Secretaria** (hospeda o SMIIC, Universidade Sustentável, análises Python e projetos futuros sem custo adicional por sistema). | **Global para a Secretaria** (múltiplas aplicações e bancos dentro do mesmo Grupo de Recursos). | Específico por projeto/conta. |
| **Forma de Contratação e Faturamento** | Dispensa de Licitação por Valor (Art. 75, II da Lei 14.133/2021), sem direcionamento de marca, com **1 única Nota Fiscal em Reais (BRL)**. | Contrato via parceiro credenciado Microsoft/AWS com **1 única Nota Fiscal em Reais (BRL)**. | Pagamento internacional em Dólar (USD). |
| **Investimento Estimado** | **R$ 450,00 a R$ 950,00 / mês** *(capacidade corporativa de 1 TB a 2 TB SSD e 32–64 GB RAM)*. | **R$ 315,00 a R$ 575,00 / mês** *(configuração inicial escalável)*. | **~US$ 52,00 a US$ 64,00 / mês**. |

---

## 5. FUNDAMENTAÇÃO LEGAL, PROPRIEDADE INTELECTUAL E LOJAS OFICIAIS

| Referência Normativa / Institucional | Dispositivo Legal / Regulamentar | Aplicação Direta ao SMIIC | Link Oficial |
| :--- | :--- | :--- | :--- |
| **Lei Federal nº 14.133/2021** *(Nova Lei de Licitações)* | **Art. 93** *(Cessão Patrimonial de Software)* e **Art. 75, II** *(Dispensa por Valor)*. | Garante que qualquer serviço contratado de sustentação, manutenção ou evolução tecnológica preserva **100% da propriedade patrimonial do sistema para o Município de Cachoeiras de Macacu**. | https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm |
| **Lei Federal nº 9.609/1998** *(Lei do Software)* | **Art. 3º** e **Art. 4º** *(Registro no INPI e Titularidade Pública)*. | Ampara o registro do código-fonte (Hash SHA-512) no **INPI** tendo o Município (CNPJ) como Titular Patrimonial e a equipe técnica da Secretaria como Autora Intelectual. | https://www.planalto.gov.br/ccivil_03/leis/l9609.htm |
| **Lei Federal nº 13.709/2018** *(LGPD)* | **Art. 7º, III e VII** e **Art. 23** *(Poder Público)*. | Fundamenta o tratamento de dados para execução de políticas públicas de defesa civil e preservação da vida, formalizado na rota pública `/privacidade` e no Relatório de Impacto (RIPD). | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm |
| **Google Play Console** | **Política de Apps Governamentais**. | Requer conta institucional de Organização vinculada ao CNPJ e domínio oficial do ente público para concessão do **Selo Oficial "Governo"** na loja Android (taxa única de US$ 25,00). | https://support.google.com/googleplay/android-developer/answer/13986130?hl=pt-BR |
| **Apple Developer Program** | **Government Fee Waiver (D-U-N-S)**. | Concede **isenção integral de 100% da anuidade** para órgãos governamentais mediante validação do código internacional D-U-N-S vinculado ao CNPJ municipal. | https://developer.apple.com/programs/government/ |
