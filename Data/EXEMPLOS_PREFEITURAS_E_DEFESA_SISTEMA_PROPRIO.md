# ESTUDO COMPARATIVO: APLICATIVOS GOVERNAMENTAIS DE PREFEITURAS NAS LOJAS OFICIAIS E ANÁLISE TÉCNICA DE SOBERANIA MUNICIPAL (SISTEMA PRÓPRIO VS. LOCAÇÃO SAAS)
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

---

## 1. BENCHMARKING INSTITUCIONAL: PREFEITURAS BRASILEIRAS COM APLICATIVOS CLIMÁTICOS E DE DEFESA CIVIL EM CONTA PRÓPRIA

Diversas Prefeituras brasileiras — incluindo municípios do Estado do Rio de Janeiro — mantêm seus sistemas de inteligência climática, monitoramento meteorológico e Defesa Civil publicados diretamente sob **conta institucional própria do Município** nas lojas oficiais (*Google Play Store* e *Apple App Store*), atendendo às diretrizes internacionais de autenticidade governamental:

| Ente Federativo / Órgão | Nome do Aplicativo Oficial | Titular da Conta de Desenvolvedor na Loja | Escopo Funcional e Semelhança com o SMIIC |
| :--- | :--- | :--- | :--- |
| **Prefeitura Municipal de Niterói (RJ)** | **Alerta DCNIT** | **Prefeitura Municipal de Niterói / Secretaria de Defesa Civil e Geotecnia** | Monitoramento meteorológico próprio do município, leitura de estações pluviométricas, emissão de boletins e alertas de chuva severa à população. |
| **Prefeitura da Cidade do Rio de Janeiro (RJ)** | **COR.Rio** *(Pacote: `br.rio.prefeitura.cor.rio`)* | **Prefeitura da Cidade do Rio de Janeiro (IPLANRIO)** | Integra o sistema *Alerta Rio*, radar meteorológico, estações climáticas, níveis operacionais de crise do município, notificações *push* da Defesa Civil e envio de relatos cidadãos de alagamentos e quedas de árvores. |
| **Prefeitura de Belo Horizonte (MG)** | **Defesa Civil - SIMDEC BH** | **Prefeitura de Belo Horizonte (PRODABEL)** | Sistema Municipal de Defesa Civil próprio da Administração Municipal para gestão de vistorias, riscos geológicos/hidrológicos e chamados públicos. |
| **Prefeitura de Sorocaba (SP)** | **Defesa Civil Sorocaba** | **MUNICIPIO DE SOROCABA** | Aplicativo institucional registrado sob o CNPJ do Município para transmissão de alertas de alagamentos e registro de ocorrências. |
| **Prefeitura de Ouro Preto (MG)** | **Defesa Civil Ouro Preto** | **Prefeitura Municipal de Ouro Preto** | Mapeamento de áreas de risco de encostas, alertas meteorológicos e recebimento de ocorrências georreferenciadas. |
| **Prefeitura de São Sebastião (SP)** | **Defesa Civil Digital** | **Prefeitura Municipal de São Sebastião** | Plataforma municipal voltada à comunicação direta de riscos, pontos de abrigo e prevenção comunitária. |

### Links Oficiais de Verificação
* **Google Play — COR.Rio (Prefeitura do Rio):** https://play.google.com/store/apps/details?id=br.rio.prefeitura.cor.rio
* **Apple App Store — COR.Rio (Prefeitura do Rio):** https://apps.apple.com/br/app/cor-rio/id1598379109
* **Política Oficial do Google Play para Apps Governamentais:** https://support.google.com/googleplay/android-developer/answer/13986130?hl=pt-BR

---

## 2. ANÁLISE TÉCNICA E JURÍDICA: "SISTEMA PRÓPRIO MUNICIPAL (SMIIC)" VS. "LOCAÇÃO DE SOFTWARE GENÉRICO DE PRATELEIRA (SAAS)"

Na Administração Pública Municipal, coexistem duas naturezas distintas de sistemas informatizados, cujos regimes jurídicos e impactos orçamentários diferem substancialmente:

### 2.1. Locação de Software Genérico de Prateleira (SaaS Multi-Prefeituras)
Corresponde aos contratos nos quais uma empresa privada desenvolve um produto padronizado (a exemplo de plataformas genéricas de protocolo ou ouvidoria) e comercializa licenças temporárias de uso para dezenas de municípios simultaneamente:
* **Titularidade:** O código-fonte, a marca e a conta nas lojas de aplicativos pertencem exclusivamente à empresa privada.
* **Custo Recorrente:** Elevado dispêndio mensal de locação de licença (frequentemente entre R$ 8.000,00 e R$ 35.000,00 mensais).
* **Dependência Contratual:** Ao término da vigência contratual, o acesso é interrompido e a Administração Municipal perde a disponibilidade da plataforma.

### 2.2. Sistema Próprio e Patrimônio Tecnológico do Município (Caso do SMIIC)
O **SMIIC** configura um sistema próprio, concebido sob medida no âmbito da Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos para atender às particularidades científicas e territoriais de Cachoeiras de Macacu:
1. **Aderência Científica e Cartográfica Local:** Diferentemente de sistemas genéricos de mercado, o SMIIC integra nativamente a rede municipal de estações escolares (*HexaClima / Exaclima*), processa a equação local do **Índice de Risco de Incêndio Florestal (IRIF)** calibrada por declividade e vegetação de cada microbacia, e incorpora as bases oficiais GeoJSON das 61 localidades rurais, 36 bairros e Unidades de Conservação locais (*Parque Estadual dos Três Picos* e *APA da Bacia do Rio Macacu*).
2. **Economicidade e Eficiência Orçamentária (Art. 5º da Lei Federal nº 14.133/2021):** Uma vez que a arquitetura e o desenvolvimento original já pertencem ao Município sem custo de licenciamento, a despesa pública restringe-se à infraestrutura de hospedagem em nuvem (Cloud VPS) e eventual suporte técnico sob o regime do **Art. 93 da Lei Federal nº 14.133/2021**, gerando economia superior a R$ 100.000,00 anuais aos cofres municipais.
3. **Conformidade com as Políticas de Autenticidade das Lojas (Google e Apple):** Conforme as diretrizes do *Google Play Console (Requisitos para Apps Governamentais)* e da *Apple*, aplicativos que exibem brasões municipais e emitem alertas oficiais de Defesa Civil devem estar vinculados à conta institucional da Organização Governamental, garantindo a concessão do **Selo Oficial "Governo"** e a confiança da população na veracidade dos alertas emitidos.
4. **Soberania Perpétua sobre os Dados e o Sistema:** Mesmo que o Município contrate empresa especializada para hospedar, sustentar ou evoluir o sistema (nos termos do **Art. 93 da Lei Federal nº 14.133/2021**), a titularidade patrimonial do código-fonte, do banco de dados histórico e das contas nas lojas permanece integralmente com a Prefeitura Municipal de Cachoeiras de Macacu.
