# Guia do Processo Administrativo de Hospedagem nas Prefeituras + Minuta Pronta de Termo de Referência (Lei nº 14.133/2021)
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

Este documento explica **como as outras Prefeituras montam o Processo Administrativo** para contratar hospedagem sem indicar nome de empresa (cumprindo a **Lei de Licitações nº 14.133/2021**), quais hospedagens normalmente vencem esses processos, **como tudo funciona dentro de uma única VPS** e já traz a **Minuta Pronta do Termo de Referência (TR)** para você abrir o processo ou o chamamento de propostas.

---

## 1. Por que a Prefeitura disse que "não pode escolher o nome da empresa"? (E como as outras Prefeituras fazem)

Na Administração Pública brasileira, a **Lei Federal nº 14.133/2021 (Nova Lei de Licitações)** proíbe que o órgão público escreva no pedido de compra *"Quero contratar a empresa X (ex: Vercel, Supabase ou Locaweb)"*, pois isso seria considerado "direcionamento de marca".

### Como as outras Prefeituras resolvem isso rapidamente?
1. **A Modalidade Usada: Dispensa de Licitação por Valor (Art. 75, inciso II da Lei 14.133/2021):**
   * A lei permite que a Prefeitura contrate serviços de tecnologia que custem até **R$ 59.906,02 por ano** de forma rápida por **Dispensa de Licitação (Chamamento de Propostas / Dispensa Eletrônica com 3 orçamentos)**, sem precisar fazer um Pregão demorado!
   * Como a hospedagem do SMIIC custa entre **R$ 150,00 e R$ 500,00 por mês** (**R$ 1.800,00 a R$ 6.000,00 por ano**), ela se encaixa com folga na Dispensa de Licitação!
2. **Como o pedido é escrito sem citar marca:**
   * A Secretaria anexa ao Processo Administrativo um **Termo de Referência (TR)** descrevendo as **especificações técnicas mínimas** do servidor em nuvem (*"Servidor Virtual Privado em Nuvem - Cloud VPS com Linux, suporte a Docker, Node.js, Python, Banco de Dados PostgreSQL com extensão geográfica PostGIS e 150 GB de armazenamento SSD"*).
   * Com essa descrição técnica neutra, **qualquer empresa nacional de hospedagem/nuvem** pode enviar orçamento e emitir Nota Fiscal para a Prefeitura!

---

## 2. Quais Hospedagens as Prefeituras Normalmente Usam quando fazem esse Chamamento?

Quando uma Prefeitura publica esse Termo de Referência de Cloud/VPS, três tipos de empresas costumam fornecer o serviço no Brasil:
1. **Provedores Nacionais de Cloud Server / VPS:** Empresas brasileiras com datacenter em São Paulo que faturam por Nota Fiscal/Boleto para Prefeituras, como **Locaweb Corporate (Cloud Server / Jelastic)**, **KingHost**, **Magalu Cloud**, **UOL Host / Compass**, **Claro Cloud (Embratel)** e **Hostinger Brasil**.
2. **Integradoras / Revendas de Governo ("Cloud Brokers"):** Empresas brasileiras credenciadas que participam do chamamento da Prefeitura e entregam uma assinatura da **Microsoft Azure**, **AWS** ou **Google Cloud** faturando em Reais com CNPJ nacional (como *Brasoftware*, *SoftwareOne*, *Claranet*, *SantoDigital*).
3. **Empresas Regionais de Datacenter / TI:** Empresas de infraestrutura do Estado do Rio de Janeiro que fornecem servidores virtuais dedicados (VPS Gerenciada) com suporte técnico incluso.

---

## 3. Na prática: Se contratarem "Só uma VPS", como o Sistema Web, o Banco, as Fotos e o App vão funcionar lá dentro (SEM usar Supabase)?

**Vai funcionar 100% dentro da VPS, sem assinar absolutamente NADA por fora (nem Supabase, nem Vercel, nem Render) e sem depender da rede ou de domínio da TI da Prefeitura!**

Veja como funciona de forma super simples:

1. **O que é a VPS?**
   * Pense na VPS como um **computador potente ligado 24 horas por dia na internet**, que a empresa vencedora da cotação entrega pronto para você usar.
   * **O que é "IP Fixo" e "Domínio"?** Você e a Prefeitura **não** precisam ter isso no prédio! A própria empresa da VPS já entrega a VPS com um endereço próprio na internet (o IP fixo já vem junto com a VPS automaticamente) e pode incluir no pacote um endereço de site comum (ex: `smiicmacacu.com.br`), já com o cadeado de segurança (`https://`).

2. **Onde fica o Banco de Dados se não vamos usar o Supabase?**
   * O banco de dados real que guarda suas tabelas chama-se **PostgreSQL**.
   * O **PostgreSQL é um programa 100% GRATUITO** que já vem instalado **direto dentro da própria VPS**!
   * Ou seja: **o banco de dados fica 100% incluso dentro da VPS**, sem pagar nenhuma assinatura separada. Você inclusive já tem o conector do PostgreSQL (`pg`) instalado no seu projeto (`frontend_web/package.json`) e o arquivo `Data/supabase_setup.sql` cria todas as tabelas direto no PostgreSQL da VPS!

3. **Onde ficam as Fotos das Ocorrências se não vamos usar o Supabase?**
   * As fotos enviadas pelo aplicativo ficam salvas **em uma pasta direto no disco (HD/SSD de 150 GB) da própria VPS**!
   * Quando o cidadão envia a ocorrência no celular, o aplicativo manda a foto e os dados para o seu **Sistema Web (`frontend_web`)** que está na VPS. O Sistema Web guarda a foto na pasta da VPS e grava a linha no banco **PostgreSQL** da VPS!

```mermaid
flowchart TB
    subgraph VPS["🖥️ SERVIDOR VIRTUAL ÚNICO (VPS CONTRATADA)<br/>Tudo incluso no mesmo lugar — Sem Supabase / Sem Vercel"]
        DOM["🌐 Endereço do Site + Cadeado HTTPS<br/>(Já vem incluso na própria VPS)"]
        WEB["⚙️ Seu Sistema Web (Next.js) + Python<br/>(Recebe os dados do Site e do Aplicativo)"]
        PG[("🗄️ Banco de Dados PostgreSQL + PostGIS<br/>(Programa GRATUITO instalado dentro da VPS)")]
        PASTA["📁 Pasta de Imagens no Disco da VPS<br/>(Guarda as fotos das ocorrências nos 150 GB da VPS)"]
        
        DOM --> WEB
        WEB <--> PG
        WEB <--> PASTA
    end

    APP["📱 Aplicativo Mobile nos Celulares<br/>(Android e iPhone)"] <-->|Envia Ocorrência, GPS e Foto direto para a VPS| DOM
    NAV["💻 Computadores das Secretarias<br/>(Abrem o Painel Web)"] <-->|Acessam pela Internet| DOM
```

---

## 4. [MODELO PRONTO] Minuta de Termo de Referência (TR) para Abrir o Processo Administrativo / Chamamento (Lei nº 14.133/2021)

*(Você pode entregar este texto diretamente ao setor administrativo / TI da Prefeitura para colher as 3 cotações ou publicar o Aviso de Dispensa Eletrônica — ele não cita marcas proprietárias de hospedagem e atende 100% à Lei 14.133/2021)*:

---

### TERMO DE REFERÊNCIA — CONTRATAÇÃO DE INFRAESTRUTURA GLOBAL DE HOSPEDAGEM EM NUVEM (CLOUD VPS MULTISSISTEMAS) DA SECRETARIA

#### 1. DEFINIÇÃO DO OBJETO (Art. 6º, XXIII, "a" da Lei nº 14.133/2021)
1.1. Contratação de empresa especializada para prestação de serviços continuados de fornecimento de **Infraestrutura Global de Computação em Nuvem (Servidor Virtual Privado — Cloud VPS Multissistemas / IaaS)**, com recursos dedicados de processamento, memória, armazenamento em estado sólido (SSD/NVMe), endereço IP público fixo, suporte a múltiplos domínios/subdomínios, containers Docker e rotina automatizada de backups, visando centralizar a hospedagem de **todos os sistemas web (front-end), serviços de back-end/APIs, aplicativos móveis e bancos de dados dos projetos atuais e futuros da Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos** de Cachoeiras de Macacu/RJ (incluindo o *Sistema Municipal Integrado de Inteligência Climática — SMIIC*, a plataforma *Universidade Sustentável* e demais sistemas da pasta).

#### 2. FUNDAMENTAÇÃO E JUSTIFICATIVA DA CONTRATAÇÃO (ESCOPO GLOBAL DA SECRETARIA)
2.1. A Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos desenvolve e mantém internamente múltiplos projetos tecnológicos estratégicos para o Município — compreendendo plataformas web em React/Next.js/Vite, serviços de back-end em Node.js e Python, aplicativos móveis e bancos de dados relacionais e geográficos.
2.2. Em observância aos princípios da **eficiência, economicidade e planejamento** (Art. 5º da Lei nº 14.133/2021), em vez de realizar contratações fragmentadas para cada novo sistema ou projeto criado pela Secretaria, a contratação de uma **única Infraestrutura Global (Cloud VPS Multissistemas)** dimensionada com folga operacional permite hospedar simultaneamente todos os projetos atuais e futuros da pasta sob um único contrato administrativo e uma única fatura mensal.
2.3. A infraestrutura em nuvem (Datacenter padrão mínimo Tier III) garante operação ininterrupta (24x7), proteção contra quedas locais de energia ou internet durante eventos climáticos severos, soberania dos dados municipais e conformidade com a LGPD (Lei nº 13.709/2018).

#### 3. ESPECIFICAÇÕES TÉCNICAS MÍNIMAS DO OBJETO (DIMENSIONAMENTO GLOBAL MULTISSISTEMAS)
Para suportar simultaneamente múltiplos sistemas (front-end, back-end e múltiplos bancos de dados) da Secretaria sem necessidade de novos termos aditivos, a empresa contratada deverá disponibilizar Servidor Virtual Privado (Cloud VPS) com, no mínimo, as seguintes características técnicas:

| Item | Requisito Técnico | Especificação Mínima Exigida (Escopo Global da Secretaria — Horizonte de 5 Anos) |
| :--- | :--- | :--- |
| **01** | **Processamento (CPU)** | Mínimo de **8 a 16 vCPUs** (núcleos virtuais dedicados de alta performance x86_64) para execução simultânea de múltiplos portais web, geoprocessamento e rotinas pesadas em Python. |
| **02** | **Memória Principal (RAM)** | Mínimo de **32 GB a 64 GB de Memória RAM ECC DDR4/DDR5** (dimensionado com alta folga para múltiplos sistemas em Node.js/React, APIs em Python, processamento de mapas e múltiplos bancos de dados simultâneos sem risco de lentidão). |
| **03** | **Armazenamento Rápido + Área de Acervo (1 TB a 2 TB)** | Mínimo de **1 TB (1.000 GB) a 2 TB (2.000 GB) de armazenamento SSD/NVMe + Block/Object Storage** (dimensionado para comportar anos de fotos de ocorrências em alta resolução, vídeos/materiais da *Universidade Sustentável*, bases cartográficas/GeoJSON/Shapefiles pesados e todos os bancos de dados da Secretaria), com suporte a **expansão elástica de disco a quente** (sem desligar o servidor). |
| **04** | **Banco de Dados e Ambientes Pré-Instalados (Inclusos)** | Distribuição **Linux Ubuntu Server LTS (64-bit)** entregue com painel visual de gestão de aplicações/containers (ex: *Coolify / Easypanel / Docker*) e **Banco de Dados PostgreSQL 15+ (com extensão geográfica PostGIS)** instalado e ativo dentro do próprio servidor (permitindo a criação ilimitada de bancos de dados separados para cada projeto da Secretaria), além de suporte nativo a **Node.js 20+ (React/Next.js/Vite)** e **Python 3.11+**, sem custos adicionais de licença. |
| **05** | **Endereço de Rede, Domínios Web e Certificados SSL (Inclusos)** | Fornecimento pela própria contratada do endereço público da VPS (IPv4 dedicado já incluso), suporte ao apontamento de **múltiplos domínios e subdomínios ilimitados** (para que cada projeto da Secretaria tenha seu próprio link independente) e **Certificados de Segurança HTTPS (SSL/TLS)** gratuitos e automáticos para todos os projetos. |
| **06** | **Tráfego e Conectividade** | Franquia de tráfego mensal mínima de **10 TB/mês ou Ilimitada** em porta de alta velocidade (**1 Gbps**); liberação de portas HTTP/HTTPS (80/443) e tráfego de saída para consumo de APIs externas. |
| **07** | **Localização e Latência (Soberania)** | Datacenter localizado preferencialmente em **território nacional (Brasil)** ou com latência inferior a 50ms para o Estado do Rio de Janeiro, operando em infraestrutura padrão Tier III ou superior. |
| **08** | **Rotina de Backup e Snapshots** | Serviço automatizado de **Backups / Snapshots semanais ou diários** da instância completa, com retenção mínima de 7 dias para recuperação rápida (*Disaster Recovery*). |
| **09** | **Acordo de Nível de Serviço (SLA)** | Garantia de disponibilidade (*Uptime*) de no mínimo **99,5% ao mês**, com suporte técnico em língua portuguesa e emissão de Nota Fiscal nacional em Reais (BRL). |

#### 4. PRAZO DE VIGÊNCIA E EXECUÇÃO
4.1. O prazo de vigência da contratação será de **12 (doze) meses**, prorrogável nos termos dos arts. 106 e 107 da Lei Federal nº 14.133/2021, por tratar-se de serviço continuado de tecnologia da informação essencial à Defesa Civil e à gestão ambiental municipal.
4.2. O prazo para disponibilização das credenciais de acesso à infraestrutura em nuvem será de até **05 (cinco) dias úteis** após a emissão da Nota de Empenho / Ordem de Serviço.

#### 5. PROPRIEDADE INTELECTUAL E PROTEÇÃO DE DADOS (LGPD)
5.1. A contratada fornecerá **exclusivamente a infraestrutura de hospedagem (IaaS / VPS)**, permanecendo a totalidade do código-fonte, da arquitetura de software, das credenciais de lojas de aplicativos e dos dados armazenados sob **propriedade intelectual e titularidade exclusiva do Município de Cachoeiras de Macacu**, sendo vedado à contratada acessar, copiar ou utilizar os sistemas hospedados para quaisquer outros fins.
