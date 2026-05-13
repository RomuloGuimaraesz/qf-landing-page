---
name: How it works desktop
overview: "Estender a secção `#how-it-works` já implementada em mobile com media query `min-width: 64rem`, reutilizando o mesmo markup (BEM, ícones em `assets/icons/`, i18n) e ajustando apenas CSS estrutural, um wrapper opcional para a barra inferior e a chave do título para coincidir com o Figma (\"Tecnologia\")."
todos:
  - id: html-footer-wrapper
    content: "Wrap back-to-top + new desktop-only #contact CTA in .how-it-works__footer in index.html"
    status: completed
  - id: css-desktop-hiw
    content: "Extend @media (min-width: 64rem) in styles.css: inner width/padding, eyebrow inline, title 64px, 3-col grid, card/icon tweaks, footer flex + .how-it-works__footer-chat"
    status: completed
  - id: i18n-title-line3
    content: Update howItWorksTitleLine3 in pt-BR, en, es in js/i18n.js to match Figma (Technology wording)
    status: completed
  - id: a11y-focus
    content: Add focus-visible rule for .how-it-works__footer-chat alongside existing how-it-works focus selectors
    status: completed
isProject: false
---

# Desktop "Como funciona" alinhado ao Figma `7450:318`

## Contexto

- O frame [Figma `7450:318](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7450-318)` descreve um artboard **1200px** com: eyebrow numa linha, título **64px** em três linhas, **três cards em linha** (~330px cada, `border-radius` 44px, blur + borda branca), e na base **Topo** à esquerda + **Fale com o terapeuta** à direita (estilo do bubble anotado: `border-radius` 16px 16px 0 0, `rgba(0,0,0,0.5)`, `backdrop-filter: blur(8px)`).
- O site já tem a secção em `[index.html](index.html)` (linhas ~~316–463), estilos base em `[css/styles.css](css/styles.css)` (~~718–974), e o tab fixo `#how-it-works-chat-tab` **oculto no desktop** (`display: none` em `@media (min-width: 64rem)`), com o CTA equivalente no hero (`[.hero__chat-bubble](css/styles.css)` ~1213–1240). O `[js/main.js](js/main.js)` (`initHowItWorksChatPin`) já não fixa o tab em desktop (`isDesktopNav()`).

## Decisões de produto / a11y

- **Reutilizar** o mesmo `<ol>` de passos, SVGs locais (`how-it-works-*.svg`) e chaves `data-i18n` existentes; **não** usar URLs temporárias do MCP.
- **Barra inferior no desktop**: envolver o link "Topo" e um **segundo** link para `#contact` (mesmo destino e copy que `chatTherapistCta` / `chatTherapistAriaLabel`) num wrapper flex, visível só a partir de `64rem`, para espelhar o Figma. Duplicar o CTA é aceitável (hero no fold + CTA ao fim da secção); o tab fixo continua só em viewport estreita.
- **Cópia do título**: o Figma usa **"impulsionado por Tecnologia"** na terceira linha; o catálogo em `[js/i18n.js](js/i18n.js)` hoje diz **"… com IA"** em pt-BR/en/es. Atualizar **só** `howItWorksTitleLine3` nos três idiomas para alinhar ao layout (sem alterar `navHowItWorks` / `sectionHowItWorks`).

## Alterações por ficheiro

### 1. `[index.html](index.html)`

- Após `</ol>`, substituir o bloco solto do link "Topo" por um wrapper, por exemplo `how-it-works__footer`, contendo:
  - o `<a class="how-it-works__back-to-top" href="#main">` inalterado (ou com classe extra se precisar de reset de `margin-top` no desktop);
  - um novo `<a href="#contact" class="how-it-works__footer-chat">` com a mesma estrutura semântica do bubble (ícone + label com `data-i18n="chatTherapistCta"` e `data-i18n-aria-label="chatTherapistAriaLabel"`), reutilizando `assets/icons/bubble-chat-icon.svg` como no tab atual.
- Manter o `#how-it-works-chat-tab` **fora** do inner (comportamento mobile atual).

### 2. `[css/styles.css](css/styles.css)`

- **Mobile / base**: garantir que `.how-it-works__footer-chat` está `display: none` (ou `hidden` até desktop) para não duplicar o CTA em ecrã pequeno.
- **Dentro de `@media (min-width: 64rem)**` (junto às regras existentes da secção / hero desktop):
  - `**.section--how-it-works .how-it-works__inner**`: trocar o `max-width: 42rem` atual por alinhamento ao artboard do site — `max-width: var(--hero-desktop-artboard)` e `padding-inline: var(--hero-desktop-pad-inline)` (~80px como no Figma), coerente com o header desktop.
  - **Eyebrow**: `.how-it-works__eyebrow-line { display: inline; }` (e espaço entre as duas frases, p.ex. `white-space` no primeiro span ou espaço explícito), mantendo duas chaves i18n sem novo texto.
  - **Título**: aumentar para **64px** (`font-size` / `line-height` próximos do Figma), `font-weight: 600`, `text-shadow: 0 1px 4px rgba(0,0,0,0.2)`, margem inferior maior (~56px entre título e cards, a partir das medidas do frame).
  - `**.how-it-works__steps**`: `display: grid`, `grid-template-columns: repeat(3, 1fr)`, `gap` ~1.5rem (24px entre cards); remover `max-width` / centragem automática dos cards em desktop (`max-width: none`, `margin-inline: 0`, `width: 100%`).
  - **Cards**: ajustar `min-height` (ex.: ~15rem para cards 2–3 e ~15.25rem para o 1, ou unificar ~15.25rem), `padding` ~31px, `margin-bottom` do badge alinhado ao Figma; **ícones de fundo**: refinar `position` / `right` / `top` por `.how-it-works__step:nth-child(n) .how-it-works__card-icon` para aproximar o layout absoluto do Figma (rotação -20° mantida; em `prefers-reduced-motion` manter a regra existente que zera transform no ícone).
  - `**.how-it-works__footer**`: `display: flex`, `justify-content: space-between`, `align-items: center`, `margin-top` consistente com o frame (~48px abaixo dos cards); reset de `margin-top` no back-to-top se necessário.
  - `**.how-it-works__footer-chat**`: `display: inline-flex` no desktop, reaproveitando valores do `.hero__chat-bubble` (largura ~14rem, padding, tipografia 12px Medium, cantos superiores 16px, fundo e blur) para consistência visual.
- Incluir `.how-it-works__footer-chat:focus-visible` no bloco de `:focus-visible` do projeto (mesmo padrão dos outros links).

### 3. `[js/i18n.js](js/i18n.js)`

- Atualizar `howItWorksTitleLine3` em **pt-BR**, **en** e **es** para a variante **"Tecnologia"** / "technology" / equivalente em espanhol, alinhada ao Figma.

### 4. `[js/main.js](js/main.js)`

- **Sem alterações obrigatórias** (o pin já trata desktop). Opcional: nenhum.

## Verificação manual

- Mobile: secção inalterada visualmente (stack vertical, tab fixo após sair do hero).
- ≥1024px: três colunas, inner ~1200px com padding ~80px, eyebrow numa linha, título grande, barra Topo + CTA visível, tab fixo continua oculto.
- Teclado: foco visível nos dois links do footer; `aria-label` do CTA traduzido.
- `prefers-reduced-motion`: ícones dos cards sem rotação.

## Commit sugerido

- `feat(landing): align how-it-works section with desktop Figma layout`

