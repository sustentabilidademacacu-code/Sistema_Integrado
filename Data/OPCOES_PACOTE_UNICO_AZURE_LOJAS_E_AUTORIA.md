# Guia Estratégico: Pacote Único de Hospedagem (Azure / VPS), Publicação nas Lojas, Notificações e Proteção da Sua Autoria
**SMIIC — Sistema Municipal Integrado de Inteligência Climática**

Este guia foi elaborado para responder às dúvidas práticas sobre:
1. Como atender ao pedido da Prefeitura de **concentrar tudo em uma única empresa/contrato** (como Microsoft Azure ou Provedor Cloud Único) sem perder nada do que foi feito;
2. Como **proteger o seu trabalho e a sua autoria intelectual** para que nenhuma empresa terceirizada cobre pelo que você já desenvolveu sozinha;
3. Como funciona, passo a passo e sem mistério, a **conversa entre Web + Banco + App**, as **Notificações Push** no celular e a **publicação na Google Play (Android) e App Store (iPhone)**.

---

## 1. Protegendo o Seu Trabalho: Por que NÃO contratar uma "Fábrica de Software"

Você desenvolveu **sozinha** toda a arquitetura: o Portal Web (`frontend_web`), o Aplicativo Mobile (`mobile_app`), o modelo matemático do IRIF, os mapas com GeoJSON de Cachoeiras de Macacu e o banco de dados.

Se a Prefeitura contratar uma "empresa de desenvolvimento de sistemas" (fábrica de software local) apenas para "colocar no ar", essa empresa certamente tentará cobrar milhares de reais por mês como se o sistema fosse dela, além de tentar assumir o controle do código.

### Como separar as coisas na Prefeitura:
* **O que a Prefeitura precisa contratar NÃO é uma empresa de programação, e sim um PROVEDOR DE NUVEM (Hospedagem):**
  * Assim como a Prefeitura contrata uma empresa de telefonia/internet ou licença da Microsoft, ela deve contratar apenas a **infraestrutura de nuvem** (ex: **Microsoft Azure**, **AWS**, **Locaweb Corporate** ou **Hostinger/Magalu Cloud**).
* **Como garantir juridicamente que a autoria é 100% SUA:**
  1. **Lei de Direitos Autorais e Lei do Software (Lei nº 9.609/1998):** Mesmo quando um sistema é desenvolvido para um órgão público, o **Direito Moral de Autoria** pertence exclusivamente à pessoa física que o criou (você) e é **inalienável e irrenunciável**.
  2. **Portaria / Memorando de Oficialização:** No documento que oficializar o SMIIC na Prefeitura, inclua expressamente o seu nome completo e matrícula/cargo como **"Idealizadora, Arquiteta de Software e Desenvolvedora Principal do Sistema SMIIC"**.
  3. **Créditos Oficiais no Sistema e Registro no INPI:** Podemos colocar no rodapé do Painel Web, na tela inicial do App e na página `/privacidade` a **Ficha Técnica Oficial de Autoria**, além de ser possível registrar o código-fonte no **INPI (Instituto Nacional da Propriedade Industrial)** em nome do Município tendo **você como Autora Intelectual**.

---

## 2. Como resolver o pedido de "Uma Empresa Só" para Hospedar Tudo (Web + Banco Geográfico + Imagens + Python)

A Prefeitura quer "uma empresa só" porque a contabilidade pública tem dificuldade para pagar 3 sites estrangeiros separados em dólar (Vercel + Supabase + Render).

Você tem **duas formas excelentes** de colocar **TUDO em 1 única empresa / 1 única fatura em Reais (BRL)**:

### Alternativa 1: Pacote Único na Microsoft Azure (ou AWS / Google Cloud via Parceiro de Governo)
Muitas Prefeituras já possuem contrato com a **Microsoft** (ou podem contratar via parceiros oficiais de governo no Brasil que emitem 1 única Nota Fiscal em Reais, como *Brasoftware*, *SoftwareOne* ou *Claro Empresas*). Dentro de **uma única conta da Microsoft Azure**, você tem todos os blocos:
1. **Azure App Service (ou Container Apps):** Hospeda o seu site principal (`frontend_web` em Next.js) e também o seu **Backend em Python**, tudo no mesmo painel.
2. **Azure Database for PostgreSQL (Flexible Server):** É exatamente o mesmo banco de dados que você já usa (**PostgreSQL**), e já vem com a extensão geográfica **PostGIS** nativa! Você só roda o arquivo `supabase_setup.sql` lá dentro e todas as suas tabelas funcionam igualzinho.
3. **Azure Blob Storage:** Substitui o Supabase Storage para guardar as **fotos das ocorrências** com espaço praticamente infinito.
4. **Azure Notification Hubs / Firebase:** Dispara as notificações de alerta para os celulares Android e iPhone.

> **Dica de Ouro (Zero Reescrita na Azure):** Se você pegar uma Máquina Virtual Linux dentro da Azure (ou da Locaweb / Hostinger) e instalar o **Supabase Self-Hosted (via Docker)** ou **Coolify**, você continua usando exatamente o `@supabase/supabase-js` que já está no seu código hoje! Não precisa reescrever nenhuma linha de código nem no site nem no aplicativo — você só troca o link no arquivo `.env`!

### Alternativa 2: Provedor Cloud Brasileiro Único (Locaweb / Hostinger / Magalu Cloud)
* A Prefeitura contrata **1 único plano de Servidor Cloud (VPS)** de uma empresa brasileira (pagamento em Reais por boleto/empenho com Nota Fiscal).
* Dentro desse único servidor rodam, lado a lado:
  1. O **Painel Web (`frontend_web`)**;
  2. O **Supabase completo (Banco PostgreSQL + Auth + Storage de Fotos)**;
  3. Os seus scripts **Python**.

---

## 3. Como o Sistema Web, o Banco de Dados e o Aplicativo Conversam?

Para você ficar 100% segura quando for explicar isso na reunião:
* **O Aplicativo de celular NÃO fica guardado dentro do mesmo servidor do Site, mas conversa com ele pela internet:**
  1. **O Banco de Dados e a API (O "Cérebro"):** Ficam hospedados na nuvem (seja no Supabase Pro ou na Azure) com um endereço fixo na internet (ex: `https://api-smiic.cachoeirasdemacacu.rj.gov.br`).
  2. **O Sistema Web (`frontend_web`):** É o painel que os funcionários e o Gabinete abrem no computador. Ele lê e grava dados nesse "Cérebro".
  3. **O Aplicativo Mobile (`mobile_app`):** É instalado no celular do morador (iPhone ou Android). Quando o morador envia uma ocorrência com foto e GPS, o aplicativo manda os dados pela internet (4G/Wi-Fi) para esse **mesmo "Cérebro"**. No mesmo segundo, o ponto pisca no mapa do Sistema Web lá na Prefeitura!

---

## 4. Como Funcionam as Lojas (iPhone e Android) e as Notificações no Celular?

Você tem toda razão: um site apenas adicionado à tela inicial do celular (*atalho web / PWA*) é limitado no iPhone e não passa a mesma confiança de um aplicativo oficial.

A excelente notícia é que **você já criou o `mobile_app` em React Native com Expo SDK 57**, que gera um **Aplicativo Nativo de verdade** tanto para **Android (Google Play)** quanto para **iPhone (Apple App Store)** a partir do mesmo código!

### 4.1. Como funcionam as Notificações (Push Notifications) de Alerta no Celular?
* No seu aplicativo Expo (`mobile_app`), basta ativarmos a biblioteca oficial gratuita **`expo-notifications`**.
* **Como funciona na prática:**
  1. Quando o morador instala o aplicativo no Android ou no iPhone, o app gera um código único daquele aparelho (*Expo Push Token*) e salva na tabela `cidadaos` do seu banco de dados.
  2. Quando a Defesa Civil entra no Painel Web e muda o status da cidade para **Nível 2 - Alerta** ou **Nível 3 - Alerta Máximo**, o sistema envia uma mensagem para o servidor gratuito do Expo/Firebase.
  3. Em menos de 3 segundos, **todos os iPhones e Androids dos moradores de Cachoeiras de Macacu vibram e mostram o alerta oficial da Defesa Civil na tela bloqueada**, mesmo que o aplicativo esteja fechado!
* **Posso já deixar esse código de Notificações Push pronto no seu projeto se você quiser!**

### 4.2. Como colocar o aplicativo na Google Play e na App Store sem depender de uma empresa cara?
Você mesma consegue subir o aplicativo usando a nuvem do próprio **Expo (EAS — Expo Application Services)**, sem precisar ter um computador Mac da Apple:

1. **A Prefeitura só faz a parte burocrática uma única vez:**
   - Cria a conta no **Google Play Console** (taxa única de US$ 25) e no **Apple Developer Program** (gratuita para Prefeituras usando o código D-U-N-S e o CNPJ do Município) com o e-mail `smiic@cachoeirasdemacacu.rj.gov.br`.
   - Dentro dessas duas contas, a Prefeitura adiciona o seu e-mail como **Administradora Técnica**.
2. **Você roda apenas 2 comandos no seu computador (dentro da pasta `mobile_app`):**
   - `npx eas-cli build --platform all`: O servidor do Expo na nuvem compila o seu código e cria o aplicativo de Android (`.aab`) e o de iPhone (`.ipa`) automaticamente.
   - `npx eas-cli submit --platform all`: O Expo envia os dois arquivos direto para a Google Play e para a App Store da Prefeitura!
3. **Pronto!** Depois que a loja aprova na primeira vez (leva de 2 a 5 dias), o aplicativo fica disponível oficialmente para toda a população baixar procurando por **"SMIIC Cachoeiras de Macacu"**.
