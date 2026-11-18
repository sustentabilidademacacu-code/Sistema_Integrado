# Guia Completo de Oficialização, Respaldo Jurídico e Publicação nas Lojas (SMIIC)
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

Este documento responde de forma prática, técnica e jurídica a todas as exigências para **oficializar o sistema SMIIC e seu Aplicativo Mobile** perante a Prefeitura, a Procuradoria Jurídica, a equipe de TI e as lojas oficiais (**Google Play Store** e **Apple App Store**).

---

## 1. Respaldo Jurídico: "Aplicativo de Ajuda e Mapeamento" vs. "Serviço de Socorro"

A sua preocupação jurídica é **fundamental e totalmente pertinente**. No Direito Administrativo Brasileiro (Art. 37, §6º da Constituição Federal — Responsabilidade Civil do Estado por Omissão Específica), se um aplicativo público prometer "Acionar Resgate / Socorro" e uma viatura demorar ou não chegar a tempo, o Município (e os gestores responsáveis) pode sofrer questionamentos judiciais.

### Como o SMIIC já está blindado juridicamente (e como formalizar isso):
1. **Enquadramento Legal Correto:** O aplicativo SMIIC **NÃO é um sistema de despacho de socorro de urgência (199/193)**. Ele é juridicamente classificado como uma **Plataforma de Ciência Cidadã, Monitoramento Preventivo e Mapeamento Colaborativo de Situações Climáticas**.
2. **Dupla Trava de Ciência no Aplicativo (Já implementada em `nova-ocorrencia.tsx`):**
   - No topo da tela de envio há um botão vermelho gigante de discagem direta para a Defesa Civil (`Ligue Agora: 199 / Plantão`).
   - Há um card amarelo de **Aviso Legal Importante** informando que o formulário é apenas para **AVISO e MAPEAMENTO** e **NÃO aciona resgate, viatura ou equipe de socorro**.
   - O botão "Enviar" **só é desbloqueado** quando o cidadão marca o *checkbox* obrigatório: *"Declaro que compreendo que este formulário é apenas para AVISO e mapeamento e NÃO aciona resgate"*.
3. **Página Oficial de Política de Privacidade e Termos de Uso (`/privacidade`):**
   - Foi criada no portal Web a rota pública `/privacidade` (`frontend_web/src/app/privacidade/page.js`), contendo:
     - **Cláusula de Isenção de Socorro Imediato**;
     - **Base Legal da LGPD para o Poder Público** (Art. 7º, III e Art. 23 da Lei Federal nº 13.709/2018 — execução de políticas públicas de proteção e defesa civil);
     - **Advertência contra Trotes e Falsos Alarmes** (Art. 340 do Código Penal — Comunicação falsa de crime ou de calamidade).

---

## 2. O Que a Prefeitura Precisa Fornecer de Autorizações para Você?

Para que você tenha **100% de segurança jurídica e institucional** para operar, hospedar e publicar o sistema e o aplicativo em nome do Município, solicite formalmente à Prefeitura (Secretaria / Gabinete / TI) os **5 itens abaixo**:

### Item 1: Termo/Ofício de Autorização de Desenvolvimento, Operação e Publicação
Um documento simples (Ofício ou Portaria assinado pelo Secretário da Pasta e/ou Prefeito) declarando que:
* O sistema **SMIIC (Portal Web e Aplicativo Mobile)** é um projeto institucional oficial da **Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**;
* Você está formalmente autorizado a administrar o código-fonte, configurar os serviços em nuvem e submeter o aplicativo às lojas Google Play e Apple App Store em nome do Município;
* Autoriza o uso oficial do **Brasão do Município de Cachoeiras de Macacu** e da identidade visual das Secretarias dentro do sistema e nas lojas de aplicativos.

### Item 2: E-mail Institucional Oficial (`@cachoeirasdemacacu.rj.gov.br`)
* **Por que é obrigatório?** Nem o Google nem a Apple aceitam e-mail `@gmail.com` para validar contas governamentais oficiais.
* Peça à TI a criação de um e-mail institucional exclusivo do projeto, por exemplo: **`smiic@cachoeirasdemacacu.rj.gov.br`** ou **`clima@cachoeirasdemacacu.rj.gov.br`**.
* Esse e-mail será o "dono" oficial das contas: **Supabase Pro**, **Vercel Pro**, **Render**, **Google Play Console** e **Apple Developer**.

### Item 3: Apontamento de Subdomínio Oficial (`.rj.gov.br`)
* Peça à TI para criar um apontamento DNS (tipo `CNAME` ou `A`) para a Vercel no domínio oficial da Prefeitura, por exemplo: **`smiic.cachoeirasdemacacu.rj.gov.br`**.
* **Por que isso é crucial para as lojas?** O Google Play Console faz uma verificação automática de propriedade de domínio governamental. Quando o aplicativo aponta para uma Política de Privacidade hospedada dentro do domínio oficial `cachoeirasdemacacu.rj.gov.br`, o Google comprova imediatamente que o aplicativo pertence de fato à Prefeitura!

### Item 4: Dados do CNPJ do Município e Número D-U-N-S (Para Google e Apple)
Para abrir as contas de loja em nome da Prefeitura:
* Cartão **CNPJ do Município de Cachoeiras de Macacu**;
* **Número D-U-N-S** (Dun & Bradstreet) vinculado ao CNPJ da Prefeitura (é um cadastro internacional gratuito exigido tanto pelo Google quanto pela Apple para comprovar que a pessoa jurídica/órgão público existe e para conceder a **isenção da anuidade de US$ 99 na Apple**).

### Item 5: Ato de Oficialização do Sistema (Portaria ou Decreto Municipal — Recomendado)
* Para que o sistema não seja visto apenas como um "projeto informal", a Secretaria pode publicar uma **Portaria Conjunta (Sustentabilidade + Defesa Civil)** ou um **Decreto Municipal** instituindo o SMIIC como a ferramenta oficial de monitoramento climático e articulação intersetorial do município, definindo que os alertas de Nível 0 a Nível 4 no sistema são de competência exclusiva da Defesa Civil.

---

## 3. Eles (Prefeitura / Google / Apple) Vão Revisar o Projeto Inteiro?

### 3.1. Como funciona a revisão da TI da Prefeitura (Amanhã)
* A TI da Prefeitura **não** costuma revisar o código-fonte linha por linha, especialmente se optarem pelo modelo **Nuvem Pro (Supabase Pro + Vercel Pro + Render)**.
* O que a TI da Prefeitura vai querer saber e validar com você é:
  1. **Segurança e Senhas:** Onde os dados ficam guardados? *(Resposta: Em banco PostgreSQL criptografado na região de São Paulo `sa-east-1` da AWS via Supabase, com Row Level Security ativo).*
  2. **Custos e Continuidade:** Quanto custa por mês e o que acontece se o volume de acessos subir? *(Resposta: ~US$ 52/mês somando Supabase Pro + Vercel Pro + Render, suportando mais de 200.000 fotos e milhares de acessos simultâneos).*
  3. **Independência da Rede Interna:** Se a TI assinar o plano Pro na nuvem, eles não terão trabalho de configurar servidor Linux local, nem abrir portas no firewall da Prefeitura (o que para a TI municipal é um enorme alívio!).

### 3.2. Como funciona a revisão da Google Play Store e da Apple App Store
A Google e a Apple **não leem o código-fonte**, mas uma equipe de revisores deles **instala e testa o aplicativo** antes de liberar na loja. Eles verificam obrigatoriamente **6 pontos** (que já preparamos no seu projeto):

| O que o Google e a Apple revisam | Status no seu Projeto SMIIC |
| :--- | :--- |
| **1. Comprovação de App Governamental:** Proíbem apps que usam brasão de Prefeitura sem autorização oficial do órgão público. | Exigirá a conta aberta com o CNPJ/e-mail `.gov.br` da Prefeitura + Ofício de autorização assinado pelo Secretário/Prefeito. |
| **2. Link público de Política de Privacidade (LGPD):** Obrigatório informar no formulário da loja e dentro do app. | **Pronto!** Rota `/privacidade` criada no Portal Web (`frontend_web/src/app/privacidade/page.js`). |
| **3. Justificativa das Permissões (GPS, Câmera e Galeria):** A Apple reprova se os textos de permissão estiverem em inglês ou genéricos. | **Pronto!** Configurado em português claro no arquivo `mobile_app/app.json` (`infoPlist` e `plugins`). |
| **4. Credenciais de Teste para o Revisor:** Como o app tem login (`Sou Cidadão` e `Sou Funcionário`), o revisor precisa entrar no app. | Ao enviar para a loja, basta fornecer no campo *"Credenciais de Acesso para Revisão"* 1 login de Cidadão de teste e 1 login de Funcionário de teste. |
| **5. Direito de Exclusão de Conta:** Todo app com criação de conta deve permitir que o usuário peça a exclusão de sua conta. | Documentado na Cláusula 5 da Política de Privacidade (`/privacidade`) e gerenciável pelo Painel Admin (`/admin`). |
| **6. Formulário "Segurança dos Dados" (Data Safety):** Questionário na loja perguntando quais dados o app coleta. | Você marcará: *Nome, E-mail, Telefone, Localização aproximada/precisa (apenas durante o uso) e Fotos (para funcionalidade do app, sem compartilhamento com terceiros ou publicidade)*. |

---

## 4. Resumo Passo a Passo para Oficializar e Publicar nas Lojas

1. **Na Reunião de Amanhã:**
   - Apresentar o Dossiê de Hospedagem (`DOCUMENTO_APRESENTACAO_HOSPEDAGEM_TI.md`) recomendando o **Cenário A (Supabase Pro + Vercel Pro + Render Python)** pela segurança em dias de tempestade e zero retrabalho.
   - Solicitar o **e-mail institucional** (`smiic@cachoeirasdemacacu.rj.gov.br`) e o **subdomínio oficial** (`smiic.cachoeirasdemacacu.rj.gov.br`).
2. **Formalização Administrativa:**
   - Coletar a assinatura do Secretário no **Ofício de Autorização de Publicação Governamental** e os dados do CNPJ/D-U-N-S para abertura das contas na Google Play Console (US$ 25 taxa única) e Apple Developer (isenta para governo).
3. **Geração dos Instaladores Oficiais (Build):**
   - Com a conta Expo/EAS (`npx eas-cli build --platform all`), gerar o arquivo `.AAB` (Android App Bundle para Google Play) e o pacote `.IPA` (para Apple App Store) e submeter com o link `https://smiic.cachoeirasdemacacu.rj.gov.br/privacidade`.
