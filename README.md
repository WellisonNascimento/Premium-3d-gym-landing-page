# IronFit Club — landing page premium

Landing page de vendas para a rede fictícia de academias premium **IronFit Club**, com direção
visual energética (preto obsidiana, cinza metálico, verde-neon e vermelho elétrico), cards de planos
com tilt 3D + glare holográfico, calculadora de IMC/gasto calórico, modalidades interativas e
captura de lead para aula experimental.

> **Status:** demonstração front-end. O formulário simula o envio e **não transmite nem armazena
> dados**. Nenhuma chave, token ou segredo de API existe no código cliente.

---

## Stack

- **React 19 + TypeScript** sobre **Vite 7**
- **Tailwind CSS 4** como base de utilitários + CSS próprio para o sistema visual e animações 3D
- **Lucide React** para ícones
- CSS avançado: `perspective`, `transform-style: preserve-3d`, variáveis CSS controladas por
  ponteiro, `translateZ`, keyframes, `IntersectionObserver` para reveals
- Build em arquivo único (`vite-plugin-singlefile`)

### Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # build de produção (dist/)
npm run preview  # servir o build
```

### Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` publica automaticamente o build no GitHub Pages
quando há push para `main`. Em repositórios de projeto, o caminho-base do Vite é configurado
durante o build pelo workflow. A URL publicada segue o formato
`https://<usuário>.github.io/<repositório>/`.

---

## Entregáveis e organização dos arquivos

O projeto usa a arquitetura React/Vite obrigatória deste ambiente. Os nomes clássicos pedidos no
briefing estão mapeados assim:

| Pedido no briefing | Implementação neste projeto |
| --- | --- |
| `index.html` | `index.html` (semântico, SEO, CSP, fontes, favicon) |
| `style.css` | `src/index.css` (tema/base) + `src/style.css` (layout) + `src/style-sections.css` (componentes e responsivo) |
| `script.js` | `src/App.tsx`, `src/components/*`, `src/lib/*`, `src/data/site.ts` (ES Modules, strict por padrão) |
| `.gitignore` | `.gitignore` |
| `.env.example` | `.env.example` |
| `README.md` | este arquivo |

Estrutura principal:

```text
index.html                      # metadata, CSP, fontes, fallback sem JS
src/
  App.tsx                       # composição da página e orquestração de estados
  main.tsx                      # bootstrap React
  index.css                     # tema Tailwind + base tipográfica
  style.css                     # design system, header, hero, bento, modalidades
  style-sections.css            # planos 3D, calculadora, prova social, segurança,
                                # formulário, footer, modal, animações, responsivo
  components/
    Header.tsx  Hero.tsx  Features.tsx  Modalities.tsx  Pricing.tsx
    Calculator.tsx  Proof.tsx  Security.tsx  LeadForm.tsx  Footer.tsx
    PrivacyPolicy.tsx  ui.tsx   # AnimatedNumber, Reveal, Logo, Modal, Stars
  data/site.ts                  # catálogo de exibição, unidades, copy, imagens
  lib/pricing.ts                # intenção de checkout (somente IDs) e formatação BRL
  lib/security.ts               # parsing numérico, validações, anti-bot, protocolo
```

---

## Funcionalidades

### Conversão e experiência

- Hero com composição em perspectiva, moldura 3D, cards flutuantes em camadas e HUD de treino.
- Faixa marquee animada com posicionamento/performance/atitude.
- Bento grid do método, com técnica, dados e rede nacional.
- **Abas de modalidades** (Musculação, CrossTraining, Lutas, Recovery) com painel animado,
  grade de horários, vagas e CTA contextual. Navegação por teclado (`←`/`→`) e `aria-selected`.
- **Planos Start, Iron Pro e Black VIP** com:
  - tilt 3D que acompanha o cursor;
  - glare radial dinâmico;
  - elementos em camadas com `translateZ` (badge, preço, CTA);
  - selo holográfico na borda do plano em destaque;
  - alternância **Mensal / Anual** com contador animado (`requestAnimationFrame`);
  - economia anual calculada e exibida, além do aviso de preço validado no servidor.
- **Calculadora** com abas IMC e Gasto Calórico:
  - parsing estrito de decimal pt-BR e rejeição de strings ambíguas/notação científica;
  - checagem `Number.isFinite` em todas as grandezas;
  - limites seguros (peso 25–300 kg, altura 100–250 cm, idade 14–99);
  - IMC + classificação + faixa de referência + escala visual;
  - TDEE por Mifflin–St Jeor + fatores de atividade + objetivo + macros;
  - processamento local, sem cookies/storage/network.
- **Captura de lead** para aula experimental com estado de envio, validação, protocolo, foco
  gerenciado, resumo de plano/modalidade pré-selecionados e mensagens acessíveis.
- Footer, política de privacidade em modal acessível (Escape/foco), skip link, toast de seleção
  de plano e CTA fixo no mobile.
- Microinterações respeitam `prefers-reduced-motion`.

### Integridade de preços (demonstração)

Em `src/lib/pricing.ts`, `buildCheckoutIntent()` aceita **somente** `planId` e `cycleId` e devolve
um objeto congelado com esses dois campos. Nenhum preço, total ou desconto é incluído na intenção
de checkout:

```ts
{ planId: "iron-pro", cycleId: "annual" } // payload permitido
```

O valor exibido na tela é referência comercial. Em produção, o servidor deve:

1. validar o ID do plano e a periodicidade contra o catálogo oficial;
2. recalcular descontos, tributos e total com regras privadas;
3. devolver o total acompanhado de assinatura (`HMAC`/JWT) para o checkout;
4. revalidar o total no momento da cobrança, nunca confiando no cliente.

Alterar o DOM no Inspecionar Elemento não altera a requisição nem o valor cobrado.

### Segurança e proteção de dados

- **Chaves e segredos:** nenhuma chave no bundle; leitura de `process.env` apenas no servidor.
  O `.env.example` usa nomes sem valores e alerta explicitamente sobre o prefixo `VITE_`.
- **Anti-XSS:** nenhum uso de `innerHTML`, `dangerouslySetInnerHTML` ou `document.write`. Todo
  texto de usuário entra no DOM como nó de texto (semântica de `textContent`). `sanitizeText()`
  remove caracteres de controle e limita tamanho; validações usam allowlists e regex ancoradas.
- **Tipagem segura:** `parseSafeNumber()` rejeita vazio, sinais, notação científica e múltiplos
  separadores; retorna `null` quando não há número finito. Na calculadora há `Number.isFinite`
  adicional, checagem de inteiro para idade, faixas mínima/máxima e bloqueio de resultado inválido.
- **Lead form:** validação de nome/e-mail/WhatsApp/unidade/modalidade/período/consentimento;
  e-mail e telefone são reduzidos a formatos normalizados, nunca interpretados como HTML.
- **Anti-bot em camadas:** honeypot invisível (`tabindex="-1"`), tempo mínimo de preenchimento,
  rate limit em memória, desafio aritmético e limite de tamanho nos campos. O backend deve repetir
  essas verificações e adicionar CAPTCHA/Turnstile, rate limit por IP e observabilidade.
- **CSP:** `Content-Security-Policy` no `index.html` com `default-src 'self'`, `object-src 'none'`,
  `base-uri 'self'`, `form-action 'self'`, `connect-src 'self'` e allowlist explícita para fontes e
  imagens. `script-src`/`style-src` incluem `'unsafe-inline'` **apenas porque** o bundle single-file
  inlina JS e CSS. Em produção com arquivos separados, remova `'unsafe-inline'` e use hashes ou
  nonce por requisição. `frame-ancestors` e `X-Frame-Options` devem ser enviados por **header
  HTTP** (o navegador ignora `frame-ancestors` dentro de `<meta>`).
- **Sem persistência de dados corporais/contato:** nenhum `localStorage`, `sessionStorage`,
  IndexedDB ou cookie é escrito pelo app. Os cálculos vivem na memória da aba; ao recarregar,
  desaparecem.
- **Minimização:** a página não pede CPF, cartão ou dados sensíveis. Pagamento deve ocorrer em
  ambiente do provedor certificado (PCI DSS), fora desta página.

### LGPD — decisões de privacidade

| Dado | Onde é processado | Persistência | Finalidade |
| --- | --- | --- | --- |
| Peso, altura, idade, sexo biológico, atividade | memória da aba | nenhuma | cálculo local de IMC/TDEE |
| Nome, e-mail, WhatsApp | memória da aba | nenhuma na demo | contato para aula experimental |
| Unidade, modalidade, período, plano de interesse | memória da aba | nenhuma na demo | personalizar a aula/atendimento |
| Preferências/consentimento | memória da aba | nenhuma na demo | base legal e registro do consentimento |

- A base legal declarada é consentimento + procedimentos preliminares à contratação.
- A política de privacidade (modal) cobre finalidade, retenção, compartilhamento, direitos do
  titular, cookies e contato do encarregado.
- Os dados de contato exibidos (`@ironfitclub.com.br`, telefone e CNPJ) são fictícios, coerentes
  com a natureza demonstrativa do projeto.
- Em produção, registre o consentimento no servidor, defina prazo de retenção, crie o canal do
  titular e mantenha inventário/DPIA quando aplicável.

### Acessibilidade e UX

- HTML semântico (`header`, `nav`, `main`, `section`, `footer`, `figure`, `blockquote`, `dl`).
- Skip link, foco visível, `aria-expanded`, `aria-selected`, `aria-pressed`, `aria-invalid`,
  `aria-live`, `role="alert"`, labels associadas e modais com Escape e retorno de foco.
- Contraste alto, alvos de toque ≥ 40 px, layout fluido de 320 px a telas largas.
- Estados de validação com texto (nunca apenas cor) e respeito a `prefers-reduced-motion`.

---

## CSP de produção (HTTP headers)

Exemplo para servir o build atual no mesmo domínio. **Se o build deixar de ser single-file**,
remova `'unsafe-inline'` e adote nonce/hash. Ajuste também os domínios de imagem/fonte.

```http
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https://images.pexels.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
X-Frame-Options: DENY
Cross-Origin-Opener-Policy: same-origin
```

Em Nginx, injete o header no bloco `server`. Em Vercel, use `vercel.json`/`headers`; na Netlify,
`public/_headers`. Revise também a política ao habilitar um provedor de CAPTCHA ou analytics.

---

## Contrato esperado para o back-end

```http
POST /api/leads
Content-Type: application/json

{ "name", "email", "phone", "unitId", "modalityId", "period", "planId?", "consent": true }
```

- Revalidar schema, tamanhos, allowlists, consentimento e desafio anti-bot.
- Aplicar rate limit por IP/sessão e idempotência.
- Não retornar dados pessoais; devolver apenas protocolo e status.
- Enviar ao CRM com token server-side; nunca expor esse token ao navegador.
- Para checkout: receber `{ planId, cycleId }`, consultar catálogo, devolver total assinado e
  validar novamente no webhook do PSP.

**Limitação conhecida desta demo:** o formulário não faz requisição de rede. O estado de sucesso é
simulado e a tela informa que nenhum dado foi transmitido ou armazenado. Para operar de verdade,
implemente o endpoint acima, configure as variáveis no provedor e remova o aviso de demonstração.

---

## Autorais e mídia

- Fotografias de bancos de imagem Pexels (links remotos), usadas como referência visual do
  projeto fictício. Substitua por fotos licenciadas da marca em produção.
- Fonte de exibição: Barlow Condensed; corpo: Inter; dados: JetBrains Mono (Google Fonts).
  Para máxima privacidade/performance, self-host das fontes com `font-display: swap`.
- IronFit Club, suas unidades, telefone, CNPJ e depoimentos são fictícios e criados para
  demonstração de produto.

## Checklist antes de ir ao ar

- [ ] Endpoint de leads com validação server-side, rate limit e CRM.
- [ ] CAPTCHA/Turnstile e assinatura de preços no servidor.
- [ ] CSP por header sem `'unsafe-inline'` (usar nonce/hash) após remover o build single-file.
- [ ] Fontes/imagens self-hosted ou allowlist CSP revisada.
- [ ] Políticas de privacidade/termos revisadas juridicamente.
- [ ] `VITE_*` sem segredos; `.env*` fora do Git; secret scanning ativo.
- [ ] Analytics opcional somente após consentimento.
- [ ] Testes em leitores de tela, teclado e `prefers-reduced-motion`.
