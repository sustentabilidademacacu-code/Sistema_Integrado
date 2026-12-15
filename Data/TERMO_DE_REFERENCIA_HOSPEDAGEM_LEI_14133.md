# TERMO DE REFERÊNCIA E NOTA TÉCNICA: CONTRATAÇÃO DE INFRAESTRUTURA GLOBAL DE HOSPEDAGEM EM NUVEM (CLOUD VPS MULTISSISTEMAS) — LEI FEDERAL Nº 14.133/2021
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

---

## 1. ENQUADRAMENTO NORMATIVO DA CONTRATAÇÃO (SEM DIRECIONAMENTO DE MARCA)

Em conformidade com a **Lei Federal nº 14.133/2021 (Nova Lei de Licitações e Contratos Administrativos)**, as contratações públicas de tecnologia da informação devem especificar o objeto por meio de parâmetros técnicos objetivos e funcionais (Art. 6º, inciso XXIII, e Art. 40, § 1º), vedando-se a indicação de marcas exclusivas salvo nas hipóteses legalmente justificadas.

Considerando que o custo anual estimado para o fornecimento de infraestrutura de nuvem dedicada situa-se significativamente abaixo do limite legal estabelecido no **Art. 75, inciso II, da Lei Federal nº 14.133/2021**, a contratação comporta instrução célere mediante **Dispensa de Licitação por Valor** (com coleta de propostas ou Dispensa Eletrônica no Portal Nacional de Contratações Públicas — PNCP).

* **Texto Oficial da Lei Federal nº 14.133/2021:** https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm

---

## 2. ARQUITETURA OPERACIONAL EM SERVIDOR VIRTUAL ÚNICO (CLOUD VPS MULTISSISTEMAS)

A adoção de um **Servidor Virtual Privado (Cloud VPS)** de alta capacidade permite consolidar, em uma única instância governamental isolada, todas as camadas tecnológicas dos sistemas da Secretaria, sem dependência de assinaturas externas adicionais:

1. **Banco de Dados Geográfico Incluso (PostgreSQL + PostGIS):** O SGBD relacional **PostgreSQL 15+**, acrescido da extensão espacial **PostGIS**, constitui software livre de código aberto, instalado diretamente no armazenamento SSD da VPS contratada, permitindo a criação ilimitada de bancos de dados isolados para cada sistema da Secretaria (`db_smiic`, `db_universidade_sustentavel` e demais projetos).
2. **Armazenamento Integrado de Imagens, Documentos e Mapas:** O acervo fotográfico das ocorrências (`fotos-ocorrencias`), as camadas cartográficas GeoJSON/Shapefiles e os materiais didáticos e audiovisuais são armazenados diretamente no volume de disco SSD NVMe (1 TB a 2 TB) da própria instância contratada.
3. **Execução Simultânea de Aplicações e Análise de Dados:** A disponibilidade de 32 GB a 64 GB de memória RAM e 8 a 16 vCPUs permite a execução isolada (via containers Docker) dos portais web em Next.js/React/Vite, das APIs de integração com o Aplicativo Mobile e das rotinas de Ciência de Dados e Geoprocessamento em Python (`pandas`, `geopandas`, `shapely`).

```mermaid
flowchart TB
    subgraph VPS["SERVIDOR VIRTUAL ÚNICO (CLOUD VPS MULTISSISTEMAS DA SECRETARIA)<br/>Ubuntu Server LTS + 8 a 16 vCPUs + 32 a 64 GB RAM + 1 TB a 2 TB SSD NVMe"]
        DOM["Proxy Reverso + Domínios Web + Certificados HTTPS/TLS 1.3 (Inclusos)"]
        WEB["Aplicações Web e APIs (SMIIC + Universidade Sustentável + Novos Sistemas)"]
        PY["Ambiente Python (Análise de Dados, Geoprocessamento e Automação)"]
        PG[("SGBD PostgreSQL 15+ com Extensão Geográfica PostGIS (Múltiplos Bancos Inclusos)")]
        PASTA["Volume de Armazenamento SSD (1 TB a 2 TB para Imagens, Mapas e Documentos)"]
        
        DOM --> WEB
        WEB <--> PG
        WEB <--> PASTA
        PY <--> PG
    end

    APP["Aplicativo Mobile (Android e iOS)"] <-->|Comunicação HTTPS Criptografada| DOM
    NAV["Estações de Trabalho das Secretarias"] <-->|Acesso Web HTTPS| DOM
```

---

## 3. MINUTA DE TERMO DE REFERÊNCIA (PADRÃO LEI FEDERAL Nº 14.133/2021)

### 3.1. DEFINIÇÃO DO OBJETO (Art. 6º, XXIII, "a" da Lei nº 14.133/2021)
Contratação de empresa especializada para prestação de serviços continuados de fornecimento de **Infraestrutura Global de Computação em Nuvem (Servidor Virtual Privado — Cloud VPS Multissistemas / IaaS)**, com recursos dedicados de processamento, memória, armazenamento em estado sólido (SSD/NVMe), endereço IP público fixo, suporte a múltiplos domínios/subdomínios, containers Docker e rotina automatizada de backups, visando centralizar a hospedagem de todos os sistemas web (front-end), serviços de back-end/APIs, aplicativos móveis, rotinas de geoprocessamento e bancos de dados dos projetos atuais e futuros da **Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos** de Cachoeiras de Macacu/RJ (incluindo o *Sistema Municipal Integrado de Inteligência Climática — SMIIC*, a plataforma *Universidade Sustentável* e demais sistemas da pasta).

### 3.2. FUNDAMENTAÇÃO E JUSTIFICATIVA DA CONTRATAÇÃO (Art. 6º, XXIII, "b" da Lei nº 14.133/2021)
1. A Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos desenvolve e mantém internamente múltiplos projetos tecnológicos estratégicos para o Município, compreendendo plataformas web em React/Next.js/Vite, serviços de back-end e análise espacial em Node.js e Python, aplicativos móveis e bancos de dados relacionais e geográficos.
2. Em observância aos princípios da **eficiência, economicidade e planejamento** (**Art. 5º da Lei Federal nº 14.133/2021**), a contratação de uma única Infraestrutura Global (Cloud VPS Multissistemas) dimensionada para o horizonte de 5 (cinco) anos evita contratações fragmentadas para cada novo sistema instituído pela pasta, consolidando a gestão técnica e orçamentária em um único instrumento contratual.
3. A alocação em Datacenter externo (padrão mínimo Tier III) assegura disponibilidade contínua (24x7) durante eventos meteorológicos críticos, soberania sobre as bases de dados públicas e conformidade com a Lei Geral de Proteção de Dados Pessoais (**Lei Federal nº 13.709/2018 — LGPD**).

### 3.3. ESPECIFICAÇÕES TÉCNICAS MÍNIMAS DO OBJETO

| Item | Requisito Técnico | Especificação Mínima Exigida (Escopo Global da Secretaria — Horizonte de 5 Anos) |
| :--- | :--- | :--- |
| **01** | **Processamento (CPU)** | Mínimo de **8 a 16 vCPUs** (núcleos virtuais dedicados de alta performance x86_64) para execução simultânea de múltiplos portais web, geoprocessamento e rotinas analíticas em Python. |
| **02** | **Memória Principal (RAM)** | Mínimo de **32 GB a 64 GB de Memória RAM ECC DDR4/DDR5** (dimensionado para suportar múltiplos sistemas em Node.js/React, APIs em Python, processamento espacial e múltiplos bancos de dados simultâneos). |
| **03** | **Armazenamento Rápido + Área de Acervo (1 TB a 2 TB)** | Mínimo de **1 TB (1.000 GB) a 2 TB (2.000 GB) de armazenamento SSD/NVMe + Block/Object Storage** (dimensionado para comportar acervo fotográfico de ocorrências, materiais audiovisuais da *Universidade Sustentável*, bases cartográficas/GeoJSON/Shapefiles e bancos de dados da Secretaria), com suporte a **expansão elástica de disco a quente** (sem desligamento da instância). |
| **04** | **Banco de Dados e Ambientes Pré-Instalados (Inclusos)** | Distribuição **Linux Ubuntu Server LTS (64-bit)** entregue com gerenciador de aplicações/containers (*Coolify / Easypanel / Docker*) e **Banco de Dados PostgreSQL 15+ (com extensão geográfica PostGIS)** instalado e ativo no próprio servidor (permitindo a criação ilimitada de bancos de dados isolados para cada projeto da Secretaria), além de suporte nativo a **Node.js 20+** e **Python 3.11+**, sem custos adicionais de licença. |
| **05** | **Endereço de Rede, Domínios Web e Certificados SSL (Inclusos)** | Fornecimento pela contratada de endereço público IPv4 dedicado incluso, suporte ao apontamento de **múltiplos domínios e subdomínios ilimitados** (para que cada projeto da Secretaria possua endereço independente) e **Certificados de Segurança HTTPS (SSL/TLS 1.3)** automáticos. |
| **06** | **Tráfego e Conectividade** | Franquia de tráfego mensal mínima de **10 TB/mês ou Ilimitada** em porta de alta velocidade (**1 Gbps**); liberação de portas HTTP/HTTPS (80/443) e tráfego de saída para consumo de APIs meteorológicas externas. |
| **07** | **Localização e Latência (Soberania)** | Datacenter localizado preferencialmente em **território nacional (Brasil)** ou com latência inferior a 50ms para o Estado do Rio de Janeiro, operando em infraestrutura padrão Tier III ou superior. |
| **08** | **Rotina de Backup e Snapshots** | Serviço automatizado de **Backups / Snapshots semanais ou diários** da instância completa, com retenção mínima de 7 dias para recuperação rápida (*Disaster Recovery*). |
| **09** | **Acordo de Nível de Serviço (SLA)** | Garantia de disponibilidade (*Uptime*) de no mínimo **99,5% ao mês**, com suporte técnico em língua portuguesa e emissão de Nota Fiscal nacional em Reais (BRL). |

### 3.4. PRAZO DE VIGÊNCIA E EXECUÇÃO (Arts. 106 e 107 da Lei nº 14.133/2021)
1. O prazo de vigência da contratação será de **12 (doze) meses**, prorrogável sucessivamente nos termos dos arts. 106 e 107 da Lei Federal nº 14.133/2021, por caracterizar serviço continuado de tecnologia da informação.
2. O prazo para disponibilização das credenciais administrativas da infraestrutura será de até **05 (cinco) dias úteis** contados da emissão da Nota de Empenho ou Ordem de Serviço.

### 3.5. TITULARIDADE PATRIMONIAL E PROTEÇÃO DE DADOS (Art. 93 da Lei nº 14.133/2021 e Lei nº 13.709/2018)
A contratada fornecerá a infraestrutura de hospedagem em nuvem (IaaS / Cloud VPS), permanecendo a integralidade do código-fonte, da arquitetura de software, dos modelos matemáticos, das credenciais de lojas de aplicativos e das bases de dados sob **propriedade intelectual e titularidade patrimonial exclusiva do Município de Cachoeiras de Macacu** (**Art. 93 da Lei Federal nº 14.133/2021** e **Art. 4º da Lei Federal nº 9.609/1998**), sendo estritamente vedado à contratada acessar, reproduzir, comercializar ou utilizar os sistemas e dados municipais para quaisquer outros fins.
