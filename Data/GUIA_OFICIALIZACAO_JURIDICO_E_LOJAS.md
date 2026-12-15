# DIRETRIZES DE OFICIALIZAÇÃO JURÍDICA, RESPONSABILIDADE CIVIL E REQUISITOS PARA PUBLICAÇÃO NAS LOJAS OFICIAIS (GOOGLE PLAY E APPLE APP STORE)
**Prefeitura Municipal de Cachoeiras de Macacu — Secretaria Municipal de Sustentabilidade, Clima, Ecossistema, Recursos Hídricos e Projetos Estratégicos**

---

## 1. ENQUADRAMENTO JURÍDICO DO APLICATIVO CIDADÃO: PLATAFORMA DE APOIO, PREVENÇÃO E MAPEAMENTO COLABORATIVO

Para fins de segurança jurídica da Administração Municipal (em face do **Art. 37, § 6º, da Constituição Federal**), o módulo público do Aplicativo SMIIC é técnica e juridicamente estruturado como um instrumento de **Ciência Cidadã, Prevenção Comunitária e Mapeamento Colaborativo de Situações Climáticas e Ambientais**, não se confundindo com os serviços telefônicos de despacho de socorro imediato e salvamento (199 da Defesa Civil e 193 do Corpo de Bombeiros).

### Mecanismos de Salvaguarda Jurídica Implementados no Código-Fonte
1. **Destaque Prioritário aos Canais de Socorro no Topo da Interface (`mobile_app/src/app/nova-ocorrencia.tsx`):** A tela de envio de relatos apresenta, em posição de destaque superior, botão de acionamento telefônico imediato da Defesa Civil (`199` e Plantão Municipal), além de grade de discagem rápida para Bombeiros (`193`), SAMU (`192`) e Polícia Militar (`190`) na tela inicial (`mobile_app/src/app/index.tsx`).
2. **Termo de Ciência Obrigatório Pré-Envio (*Opt-In* Expresso):** O formulário de mapeamento exibe aviso legal explícito informando que o registro destina-se ao monitoramento da Sala de Situação e **não aciona despacho automático de viaturas de resgate**, exigindo que o usuário marque caixa de confirmação obrigatória (*checkbox*) antes da liberação do botão de envio.
3. **Política de Privacidade e Termos de Uso Públicos (`/privacidade`):** A rota pública `frontend_web/src/app/privacidade/page.js` formaliza:
   - A cláusula de natureza informativa e isenção de socorro emergencial;
   - A base legal de tratamento de dados pelo Poder Público (**Arts. 7º, III e VII, e 23 da Lei Federal nº 13.709/2018 — LGPD**);
   - A advertência legal quanto à vedação de trotes e comunicações falsas de perigo ou calamidade (**Art. 340 do Código Penal Brasileiro — Decreto-Lei nº 2.848/1940** e **Art. 41 da Lei de Contravenções Penais — Decreto-Lei nº 3.688/1941**).

### Links Oficiais da Legislação Citada
* **Constituição da República Federativa do Brasil (Art. 37, § 6º):** https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm
* **Lei Federal nº 13.709/2018 (LGPD):** https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
* **Código Penal Brasileiro (Art. 340 — Falsa comunicação de crime ou contravenção):** https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm
* **Lei das Contravenções Penais (Art. 41 — Falso alarme):** https://www.planalto.gov.br/ccivil_03/decreto-lei/del3688.htm

---

## 2. REQUISITOS INSTITUCIONAIS PARA ABERTURA E VERIFICAÇÃO DAS CONTAS GOVERNAMENTAIS NAS LOJAS OFICIAIS

As diretrizes globais da **Google Play Store (Android)** e da **Apple App Store (iOS)** determinam que aplicativos oficiais que utilizam brasões e insígnias governamentais sejam vinculados à pessoa jurídica do órgão público competente:

| Requisito Institucional | Finalidade perante Google Play e Apple App Store | Providência Administrativa Necessária |
| :--- | :--- | :--- |
| **1. Conta Institucional de Organização (CNPJ + D-U-N-S)** | Comprovação da existência jurídica do Município para abertura de conta *Organization / Government* e concessão de isenção de anuidade na Apple (*Fee Waiver*). | Disponibilização do Cartão CNPJ do Município e solicitação gratuita do código internacional **D-U-N-S** junto à *Dun & Bradstreet*. |
| **2. E-mail Institucional Oficial** | Titularidade administrativa das contas nas lojas (*Google Play Console* e *Apple Developer*) e canal oficial de contato da LGPD. | Criação de endereço de e-mail institucional dedicado ao sistema (ex: `smiic@...` ou `sustentabilidade@...`). |
| **3. Ofício / Termo de Autorização Governamental** | Comprovação documental exigida na *Declaração de Apps Governamentais* do Google Play Console para uso do Brasão Municipal e publicação oficial. | Emissão de Ofício timbrado assinado pelo Secretário da Pasta e/ou Prefeito Municipal autorizando a publicação e operação técnica do aplicativo SMIIC. |
| **4. Domínio Web Oficial com Certificado HTTPS** | Hospedagem pública da Política de Privacidade (`/privacidade`) e verificação de propriedade de domínio no console das lojas. | Configuração do domínio oficial do sistema na infraestrutura de hospedagem contratada. |

### Documentação Oficial das Lojas de Aplicativos
* **Google Play Console — Requisitos para Apps Governamentais:** https://support.google.com/googleplay/android-developer/answer/13986130?hl=pt-BR
* **Google Play Console — Verificação de Conta de Organização e D-U-N-S:** https://support.google.com/googleplay/android-developer/answer/13628312?hl=pt-BR
* **Apple Developer Program — Entidades Governamentais e Isenção de Taxas:** https://developer.apple.com/programs/government/
* **Apple App Store Review Guidelines — Diretriz 5.1.1 (Privacidade e Exclusão de Conta):** https://developer.apple.com/app-store/review/guidelines/#data-collection-and-storage

---

## 3. CONFORMIDADE TÉCNICA DO PROJETO PARA REVISÃO DAS LOJAS (GOOGLE E APPLE)

O código-fonte do aplicativo (`mobile_app`) e do portal (`frontend_web`) encontra-se tecnicamente adequado aos critérios de inspeção automatizada e humana aplicados pelas equipes de revisão da Google e da Apple:

| Critério de Inspeção das Lojas | Adequação Técnica Implementada no Projeto SMIIC |
| :--- | :--- |
| **1. Declaração de Permissões Sensíveis (GPS, Câmera e Galeria)** | Arquivo `mobile_app/app.json` configurado com identificador governamental (`br.gov.rj.cachoeirasdemacacu.smiic`) e justificativas detalhadas em língua portuguesa nas chaves `infoPlist` (iOS) e `permissions` (Android). |
| **2. URL Pública de Política de Privacidade e LGPD** | Rota pública `/privacidade` implementada em `frontend_web/src/app/privacidade/page.js`, acessível sem bloqueio de login. |
| **3. Mecanismo de Solicitação de Exclusão de Conta** | Previsto na Cláusula 5 da Política de Privacidade (`/privacidade`) e operacionalizado pelo Painel Administrativo Master (`/admin`). |
| **4. Credenciais de Teste para Revisores (*App Review*)** | Suporte à disponibilização de credenciais de demonstração (perfis *Cidadão* e *Servidor*) no formulário de submissão do *Google Play Console* e do *App Store Connect*. |
| **5. Questionário de Segurança de Dados (*Data Safety / App Privacy*)** | Mapeamento restrito aos dados estritamente necessários à funcionalidade pública (Nome, E-mail, Telefone, Coordenada GPS durante o uso e Fotografia da ocorrência), com criptografia em trânsito (TLS 1.3) e ausência de compartilhamento comercial com terceiros. |
