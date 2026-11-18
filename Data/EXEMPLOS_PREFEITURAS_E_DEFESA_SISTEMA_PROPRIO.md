# Exemplos Reais de Prefeituras nas Lojas Oficiais e Defesa Técnica: "Sistema Próprio Municipal (SMIIC)" vs. "Software Alugado de Terceiros"
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

Este documento reúne **exemplos reais de Prefeituras brasileiras** (incluindo municípios vizinhos no Estado do Rio de Janeiro) que possuem suas próprias contas oficiais na **Google Play Store** e **Apple App Store**, e explica tecnicamente **por que um Sistema de Inteligência Climática próprio da Prefeitura (SMIIC) funciona de forma diferente dos softwares genéricos alugados de empresas terceiras**.

---

## 1. Exemplos Reais de Prefeituras e Órgãos Públicos com Aplicativos Climáticos e de Defesa Civil nas Lojas Oficiais

Abaixo estão exemplos reais que você pode pesquisar agora mesmo na **Google Play Store** e na **Apple App Store** para mostrar na reunião como outras Prefeituras publicam seus aplicativos em **conta própria do Município**:

| Município / Órgão | Nome do Aplicativo nas Lojas | Conta Oficial de Desenvolvedor na Loja | O que o Aplicativo Faz (Semelhança com o SMIIC) |
| :--- | :--- | :--- | :--- |
| **1. Prefeitura de Niterói (RJ)** *(Nosso vizinho no RJ!)* | **Alerta DCNIT** *(Defesa Civil de Niterói)* | **Prefeitura Municipal de Niterói / Secretaria de Defesa Civil e Geotecnia** | Monitoramento meteorológico próprio do município, leitura de estações pluviométricas, boletins, alertas de chuva forte e informações de emergência para o cidadão. |
| **2. Prefeitura do Rio de Janeiro (RJ)** | **COR.Rio** *(Centro de Operações Rio / Alerta Rio)* | **Prefeitura da Cidade do Rio de Janeiro (IPLANRIO)** — Pacote: `br.rio.prefeitura.cor.rio` | Integra o sistema **Alerta Rio**, radar meteorológico, estações climáticas, níveis operacionais de crise da cidade, notificações push da Defesa Civil e envio de relatos de alagamento e queda de árvore pelo cidadão. |
| **3. Prefeitura de Belo Horizonte (MG)** | **Defesa Civil - SIMDEC BH** | **Prefeitura de Belo Horizonte (PRODABEL)** | Sistema Municipal de Defesa Civil próprio da Prefeitura para vistorias, alertas de risco geológico/hidrológico e chamados da população. |
| **4. Prefeitura de Sorocaba (SP)** | **Defesa Civil Sorocaba** | **MUNICIPIO DE SOROCABA** | Aplicativo oficial publicado diretamente pelo CNPJ do Município de Sorocaba para alertas de alagamentos e ocorrências da Defesa Civil. |
| **5. Prefeitura de Ouro Preto (MG)** | **Defesa Civil Ouro Preto** | **Prefeitura Municipal de Ouro Preto** | Mapeamento de áreas de risco de encostas, alertas meteorológicos e envio de incidentes georreferenciados pelos moradores. |
| **6. Prefeitura de São Sebastião (SP)** | **Defesa Civil Digital** | **Prefeitura Municipal de São Sebastião** | Criado após os eventos extremos no litoral para comunicação direta de riscos, abrigos e prevenção com a população. |

> **Como pesquisar ao vivo durante a reunião:**  
> Basta abrir a Google Play Store ou App Store e digitar **`COR.Rio`** ou **`Alerta DCNIT`** ou **`Defesa Civil Sorocaba`**. Logo abaixo do nome do aplicativo, aparece o nome oficial do órgão público como proprietário da conta!

---

## 2. Por que está difícil achar uma empresa que "só hospede e coloque na loja" um aplicativo que já é da Prefeitura?

Essa é a dúvida mais importante de todas — e a resposta explica **todo o funcionamento do mercado de tecnologia para governos**:

### O Modelo 1: "Software de Prateleira Alugado" (Quando a empresa terceira coloca na loja dela)
Quando você vê uma Prefeitura contratando uma empresa que "já entrega hospedado e na loja sem usar assinatura da Prefeitura", trata-se de um **Software de Prateleira Alugado (SaaS Multi-Prefeituras)** — exemplos comuns: *1Doc*, *Colab*, *Betha*, *IPM*, *Conecta*.
* **Por que a empresa coloca na conta dela?** Porque **o aplicativo NÃO é da Prefeitura!** O código pertence à empresa privada, que aluga o mesmo sistema genérico para 50 ou 200 prefeituras ao mesmo tempo.
* **Quanto custa para a Prefeitura?** Custam contratos altíssimos de aluguel mensal (geralmente de **R$ 8.000 a R$ 40.000 por mês**, ou seja, R$ 100 mil a R$ 480 mil por ano).
* **O que acontece quando o contrato acaba?** No dia em que o contrato termina, a empresa desliga o acesso e a Prefeitura fica sem sistema, sem aplicativo e sem os painéis!

### O Modelo 2: "Sistema Próprio e Exclusivo do Município" (O caso do SMIIC!)
O **SMIIC** **não** é um aplicativo alugado de terceiros — ele é um **Patrimônio Tecnológico Próprio da Prefeitura de Cachoeiras de Macacu**, já 100% construído dentro da Secretaria de Sustentabilidade!
* **Por que as empresas de software locais não querem "só hospedar e pôr na loja"?**
  1. Porque para uma fábrica de software **não dá lucro** cobrar apenas R$ 300/mês de nuvem para subir um sistema que você já fez pronta; elas só querem contrato se puderem cobrar dezenas de milhares de reais fingindo que estão desenvolvendo ou alugando o sistema delas!
  2. Porque as **gigantes de hospedagem** (Microsoft Azure, AWS, Vercel, Supabase) vendem o servidor de nuvem, mas **são proibidas pelas regras da Google e da Apple de criar contas em nome de uma Prefeitura**.

---

## 3. Os 4 Argumentos Técnicos para Defender o SMIIC como Sistema Próprio na Assinatura da Prefeitura

Se alguém na reunião perguntar *"Por que não contratamos uma empresa daquelas que já bota na conta dela?"*, apresente estes **4 pontos irrefutáveis**:

1. **Especificidade Científica e Territorial Única de Cachoeiras de Macacu:**
   * Sistemas genéricos vendidos para várias prefeituras são apenas formulários de ouvidoria ("tapa-buraco / lâmpada queimada").
   * O **SMIIC** é um **Sistema de Inteligência Climática e Ambiental** desenhado exclusivamente para a geografia de Cachoeiras de Macacu: ele integra diretamente a API das estações meteorológicas das escolas municipais (**HexaClima / Exaclima**), calcula em tempo real a fórmula científica do **IRIF (Índice de Risco de Incêndio Florestal)** calibrada com a declividade e vegetação de cada região do município, e desenha as camadas oficiais GeoJSON das nossas Unidades de Conservação (*Parque Estadual dos Três Picos*, *APA da Bacia do Rio Macacu*), 61 localidades rurais e 36 bairros. **Nenhum software de prateleira do mercado faz isso.**

2. **Economia Brutal aos Cofres Públicos (Economicidade — Princípio da Administração Pública):**
   * O sistema já foi **100% desenvolvido internamente** na Secretaria sem custo de licença para a Prefeitura.
   * Mantê-lo em uma assinatura própria da Prefeitura (seja **Supabase Pro + Vercel Pro** por ~R$ 300/mês ou **Microsoft Azure Multissistemas** por ~R$ 315 a R$ 575/mês) gera uma economia de **mais de R$ 100.000,00 por ano** em comparação ao aluguel de uma empresa terceirizada.

3. **Exigência Oficial do Google Play e da Apple para o "Selo de Governo Oficial":**
   * De acordo com a política oficial do **Google Play Console (*Requisitos para Apps Governamentais*)**, para que o aplicativo receba o **Selo Oficial "Governo"** na loja e não seja derrubado por "Declaração Enganosa", a conta de desenvolvedor deve pertencer à **Organização Governamental (Prefeitura)** validada com o domínio `.gov.br`.
   * Além disso, em um aplicativo de **Alertas da Defesa Civil**, a população precisa ler na loja **"Prefeitura Municipal de Cachoeiras de Macacu"** como autora oficial para confiar que o alerta de evacuação ou tempestade é verídico.

4. **Soberania e Propriedade Definitiva dos Dados Municipais:**
   * Com a assinatura da nuvem (Azure ou Supabase/Vercel) e das lojas (Google/Apple) em nome da Prefeitura, o sistema, o histórico climático das estações e a base de ocorrências são **propriedade perpétua do Município de Cachoeiras de Macacu**, sem nunca ficar refém de renovação de contrato com empresa privada.
