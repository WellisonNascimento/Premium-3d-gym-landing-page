# IronFit Club: landing page

Landing page de uma rede fictícia de academias, focada em agendar uma aula experimental. Tem
abas de modalidades, planos com alternância mensal/anual, calculadora de IMC e gasto calórico e
um formulário de agendamento com validação.

> **Demonstração front-end.** O formulário valida os dados, mas não envia nem armazena nada.
> Nenhuma chave ou segredo existe no código cliente.

## Stack

- React 19 + TypeScript, Vite 7
- CSS próprio em um único arquivo (`src/styles.css`), sem framework
- Ícones: Lucide
- Fonte: Archivo (Google Fonts), usando o eixo de largura

```bash
npm install
npm run dev        # desenvolvimento
npm run typecheck  # checagem de tipos
npm run build      # typecheck + build de produção em dist/
npm run preview    # serve o build
```

O workflow `.github/workflows/deploy.yml` publica no GitHub Pages a cada push em `main`.

## Estrutura

```text
index.html              metadados, SEO (Open Graph, JSON-LD), CSP, fonte e favicon
src/
  main.tsx              bootstrap
  App.tsx               composição da página, toast, barra fixa de CTA no celular
  styles.css            tokens, tipografia, layout e componentes
  components/
    Header.tsx          cabeçalho fixo, navegação ativa por seção, menu mobile
    Hero.tsx            título, CTA, foto e números da rede
    Method.tsx          método em 3 etapas e estrutura das unidades
    Modalities.tsx      abas acessíveis (setas, Home, End)
    Pricing.tsx         planos e alternância mensal/anual
    Calculator.tsx      IMC e gasto calórico (Mifflin-St Jeor)
    Proof.tsx           depoimentos
    LeadForm.tsx        agendamento da aula experimental
    Footer.tsx
    PrivacyPolicy.tsx   conteúdo do modal de privacidade
    ui.tsx              AnimatedNumber, Logo, SectionHeading, Modal (com trava de foco)
  data/site.ts          conteúdo, contato, planos, modalidades, unidades
  lib/pricing.ts        intenção de checkout (somente IDs) e formatação em BRL
  lib/security.ts       parsing numérico, validações, desafio anti-bot
  utils/cx.ts           junta classes CSS
```

## Direção visual

- Paleta: papel `#F6F6F4`, concreto `#E8E9E5`, grafite `#1D2024` e um único acento azul
  `#2547C9`, a cor da anilha olímpica de 20 kg.
- Tipografia: uma família só. Archivo condensada e pesada nos títulos, largura normal no texto.
- Ritmo: as seções alternam fundo claro, grafite e concreto. O plano em destaque se diferencia
  pela cor, e não por um card idêntico com borda brilhante.
- Movimento só em resposta a uma ação (troca de aba, valores que mudam, toast). Tudo respeita
  `prefers-reduced-motion`.

## Integridade de preços

`buildCheckoutIntent()` (`src/lib/pricing.ts`) devolve apenas `{ planId, cycleId }`. O valor na
tela é referência: em produção o servidor recalcula o total a partir do catálogo oficial, então
alterar o HTML no navegador não muda a cobrança.

## Dados e segurança

- Nenhum dado é gravado em cookies, localStorage ou sessionStorage. Os cálculos ficam em memória.
- Texto do usuário só chega ao DOM como texto (não há `innerHTML` nem `dangerouslySetInnerHTML`).
- Formulário: validação de todos os campos, honeypot, tempo mínimo de preenchimento, intervalo
  entre envios e desafio aritmético. O backend deve repetir essas regras.
- CSP restritiva no `index.html`. Segredos ficam apenas no servidor (ver `.env.example`; nunca
  use o prefixo `VITE_` para segredos).

## Antes de publicar de verdade

- Troque telefone, e-mail e endereço em `CONTACT` (`src/data/site.ts`) e no JSON-LD do
  `index.html`. O telefone atual, (11) 4002-8922, é um número de piada conhecido e não deve ir
  para produção.
- Substitua as fotos do Pexels por fotos reais das unidades.
- Conecte o envio do formulário a um endpoint com rate limit e verificação anti-bot no servidor.
