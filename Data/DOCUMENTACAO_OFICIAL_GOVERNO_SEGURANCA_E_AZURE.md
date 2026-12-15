# ESPECIFICAÇÃO OFICIAL DE SEGURANÇA DA INFORMAÇÃO (TLS / RLS / JWT), RELATÓRIO DE IMPACTO À PROTEÇÃO DE DADOS (RIPD / LGPD) E PARÂMETROS DE NUVEM CORPORATIVA
**Sistema Municipal Integrado de Inteligência Climática (SMIIC) e Ecossistema Digital da Secretaria**  
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

---

## 1. REFERÊNCIAS LEGAIS E NORMATIVAS DE CIBERSEGURANÇA E PROTEÇÃO DE DADOS

A arquitetura de segurança e privacidade do Sistema Municipal Integrado de Inteligência Climática (SMIIC) observa os marcos legais federais e os padrões de interoperabilidade de Governo Digital listados a seguir:

* **Lei Federal nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD):** https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
* **Lei Federal nº 12.965/2014 (Marco Civil da Internet):** https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm
* **Lei Federal nº 14.129/2021 (Lei do Governo Digital):** https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14129.htm
* **Guia de Boas Práticas da LGPD pelo Poder Público (Governo Federal / ANPD):** https://www.gov.br/governodigital/pt-br/seguranca-e-protecao-de-dados/guias

---

## 2. MATRIZ DE REQUISITOS DE SEGURANÇA IMPLEMENTADOS NA ARQUITETURA SMIIC

A tabela a seguir consolida os protocolos técnicos de segurança da informação, controle de acesso e validação institucional implementados no Portal Web (`frontend_web`), no Aplicativo Mobile (`mobile_app`) e na camada de banco de dados:

| Protocolo / Sigla Técnica | Denominação Oficial | Função Técnica na Arquitetura | Status de Implementação no SMIIC |
| :--- | :--- | :--- | :--- |
| **RLS** | **Row Level Security** *(Segurança em Nível de Linha)* | Controle de acesso nativo no motor do banco de dados PostgreSQL que restringe leituras, inserções e alterações por linha de registro, impedindo manipulação não autorizada de dados internos. | **Ativo no Banco de Dados:** Tabelas operacionais protegidas por políticas de acesso e operações administrativas segregadas no servidor (`supabaseAdmin.js`). |
| **TLS 1.3** | **Transport Layer Security** *(Criptografia de Transporte HTTPS)* | Protocolo criptográfico (certificados X.509 de 256 bits) que protege integralmente os dados em trânsito entre o aplicativo móvel, os navegadores das secretarias e o servidor de banco de dados. | **Ativo em 100% das Rotas:** Comunicação estritamente via HTTPS/TLS 1.2 e 1.3 em todas as requisições REST e WebSockets. |
| **JWT & Bcrypt** | **JSON Web Tokens & Hash Criptográfico** | Mecanismo de autenticação sem exposição de credenciais, com armazenamento de senhas sob hash irreversível (*bcrypt*) e emissão de tokens de sessão assinados digitalmente com tempo de expiração. | **Ativo:** Autenticação de servidores e cidadãos gerenciada por tokens JWT assinados e validados por rota segura. |
| **SDL / Segregação de Chaves** | **Security Development Lifecycle** *(Isolamento Server-Side)* | Separação estrita entre credenciais públicas de cliente e chaves mestras de administração, mantendo chaves críticas exclusivamente em variáveis de ambiente no servidor. | **Ativo:** Rotas `/api/admin/*` executadas exclusivamente em ambiente *Server-Side* sem exposição da chave mestra ao cliente. |
| **App Signing** | **Android Keystore & Apple Distribution Certificate** | Assinatura criptográfica dos pacotes binários móveis (`.AAB` e `.IPA`), garantindo integridade do código e autenticidade do publicador perante os sistemas Android e iOS. | **Homologado via Expo EAS:** Geração automatizada de certificados criptográficos de distribuição para as lojas oficiais. |
| **D-U-N-S** | **Data Universal Numbering System** | Identificador numérico internacional de 9 dígitos vinculado ao CNPJ do ente público, utilizado pela Apple e pela Google para validação de organizações governamentais. | **Requisito Institucional:** Solicitado gratuitamente pelo CNPJ do Município para habilitação de conta governamental e isenção de taxas. |

---

## 3. RELATÓRIO DE IMPACTO À PROTEÇÃO DE DADOS PESSOAIS — RIPD (LGPD — LEI Nº 13.709/2018)

### 3.1. Identificação dos Agentes de Tratamento (Art. 5º, VI e VII da LGPD)
* **Controlador:** Município de Cachoeiras de Macacu / RJ, por intermédio da Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos.
* **Operador:** Infraestrutura de hospedagem institucional contratada pelo Município, submetida às obrigações de sigilo e segurança previstas no Art. 39 e no Art. 46 da Lei Federal nº 13.709/2018.

### 3.2. Hipóteses Legais de Tratamento pelo Poder Público (Arts. 7º e 23 da LGPD)
O tratamento de dados realizado no âmbito do SMIIC fundamenta-se estritamente nas seguintes bases legais da Lei Federal nº 13.709/2018:
1. **Art. 7º, inciso III:** Pela administração pública, para o tratamento e uso compartilhado de dados necessários à execução de políticas públicas previstas em leis e regulamentos (monitoramento climático, gestão ambiental e defesa civil);
2. **Art. 7º, inciso VII:** Para a proteção da vida ou da incolumidade física do titular ou de terceiro (prevenção e resposta a desastres hidrológicos, geológicos e incêndios florestais);
3. **Art. 23, caput:** Tratamento voltado ao atendimento da finalidade pública, na persecução do interesse público, com o objetivo de executar as competências legais e cumprir as atribuições do serviço público municipal.

### 3.3. Categorias de Dados Tratados e Princípio da Necessidade (Art. 6º, III da LGPD)
* **Servidores Municipais:** Nome completo, e-mail/credencial institucional, secretaria de lotação e registros de auditoria operacional (emissão/encerramento de alertas da Defesa Civil e emissão de pareceres técnicos de conclusão de chamados).
* **Usuários Cidadãos (Aplicativo Mobile):** Nome, endereço de e-mail, telefone de contato, bairro/localidade de referência, coordenadas geográficas (latitude e longitude capturadas exclusivamente no ato voluntário de submissão de relato, sem rastreamento em segundo plano) e fotografia do local da ocorrência.

### 3.4. Transparência e Direitos do Titular (Art. 18 da LGPD)
O sistema disponibiliza publicamente, sem exigência de autenticação prévia, a página oficial de **Política de Privacidade e Termos de Uso (`/privacidade`)**, assegurando aos titulares o direito de confirmação, correção e solicitação de exclusão definitiva de conta cadastral.

---

## 4. PARÂMETROS DE CUSTOS EM NUVEM CORPORATIVA PÚBLICA (MICROSOFT AZURE — DATACENTER BRASIL)

Caso a Administração Municipal opte pela contratação de assinatura institucional na plataforma **Microsoft Azure** (Região *Brazil South — São Paulo*), o mesmo Grupo de Recursos comporta o **SMIIC**, a plataforma **Universidade Sustentável**, rotinas em **Python** e futuros sistemas da Secretaria:

| Serviço Microsoft Azure | Finalidade Institucional | Dimensionamento de Referência | Estimativa Mensal (BRL) |
| :--- | :--- | :--- | :--- |
| **Azure App Service Plan (Linux B2 / P0v3)** | Execução simultânea do Portal SMIIC (Next.js), Backend Python, Universidade Sustentável e novos portais da Secretaria. | 2 a 4 vCPUs, 4 GB a 8 GB RAM, HTTPS/TLS nativo, domínios institucionais. | **R$ 160,00 a R$ 280,00 / mês** |
| **Azure Database for PostgreSQL (Flexible Server)** | Banco de dados relacional e espacial (**PostGIS nativo**) para os múltiplos sistemas da Secretaria. | 2 vCPUs, 4 GB RAM, 32–64 GB SSD, Backups automatizados. | **R$ 140,00 a R$ 250,00 / mês** |
| **Azure Blob Storage (Hot Tier)** | Armazenamento redundante do acervo de fotos das ocorrências, mapas e documentos PDF. | 100 GB a 500 GB LRS/GRS. | **R$ 15,00 a R$ 45,00 / mês** |
| **Notificações Push (Expo / Firebase / Azure)** | Transmissão de alertas da Defesa Civil para dispositivos Android e iOS. | Até 1 milhão de envios mensais. | **R$ 0,00 (Franquia Gratuita)** |
| **TOTAL ESTIMADO (PACOTE MULTISSISTEMAS)** | **Infraestrutura Consolidada da Secretaria em São Paulo (BR)** | **Fatura Única Nacional (BRL)** | **~R$ 315,00 a R$ 575,00 / mês** |
