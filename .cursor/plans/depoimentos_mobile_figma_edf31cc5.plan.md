---
name: Depoimentos mobile Figma
overview: "Substituir o placeholder de `#testimonials` por uma secção mobile alinhada ao frame Figma `7451:350`: fundo azul contínuo com o “Como funciona”, tipografia (eyebrow + título branco), carrossel horizontal com cartões vidro/branco, link “Ver todos” para as mesmas avaliações Google do hero, indicadores tipo pílula + pontos, e link “Topo” reutilizando padrões de acessibilidade e i18n já usados no projeto."
todos:
  - id: html-structure
    content: "Substituir bloco #testimonials em index.html: eyebrow, h2, Ver todos, região carrossel + artigos, paginação, link Topo; head com font Source Serif 4"
    status: completed
  - id: css-testimonials
    content: Adicionar .section--testimonials e bloco testimonials__* em css/styles.css (snap, cartões vidro/branco, paginação, reduced-motion, breakpoint desktop mínimo)
    status: completed
  - id: i18n-keys
    content: Estender js/i18n.js (pt-BR/en/es) com chaves eyebrow, título, view all, aria carrossel, copy por slide, labels de paginação
    status: completed
  - id: js-carousel
    content: "initTestimonialsCarousel em js/main.js: scroll-snap sync com botões, reduced-motion"
    status: completed
  - id: assets-avatar
    content: Guardar avatar estável em assets/images/ (download do export Figma na fase de implementação)
    status: completed
isProject: false
---

# Secção Depoimentos (mobile) conforme Figma `7451:350`

## Referência de design

- Ficheiro: [Figma — node `7451:350](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7451-350)` (nome do frame: *quantica-funcional-landing-page-above-the-fold-mobile-depoiments*).
- Elementos a replicar **nesta secção**: fundo `#74b6f2` (já tokenizado como `[--hiw-gradient-end](css/styles.css)`), eyebrow branca Inter **20px** / **35px** line-height, título Inter **32px** / **45px** em várias linhas com `text-shadow`, linha “Ver todos” branca sublinhada **14px**, carrossel com cartão exterior (~~`322×272`, `border-radius: 44px`, gradiente + `backdrop-filter: blur(8px)`) e interior branco (~~`306×256`, `border-radius: 36px`), estrelas no topo do cartão, título da citação em **Source Serif 4** semibold **16px**, corpo **Inter 12px** `#808080`, avatar **40px** + nome, barra de paginação (`rgba(0,0,0,0.25)`, pílula ativa + pontos), botão **Topo** (mesmo tratamento que `[.how-it-works__back-to-top](css/styles.css)`).
- **Fora de âmbito (evitar duplicação)**: a aba fixa “Fale com o terapeuta” do mockup — o site já a mostra após sair do hero (`[#how-it-works-chat-tab](index.html)` + `[initHowItWorksChatPin](js/main.js)`); não adicionar segunda aba na secção de depoimentos.

## Estado atual

- `[index.html](index.html)` (c. 466–470): `#testimonials` é apenas `.section` + `container` + `<h2 data-i18n="sectionTestimonials">`.
- Padrões reutilizáveis: gradiente/fundo azul e tipografia “how it works” em `[.section--how-it-works](css/styles.css)` / `[.how-it-works__*](css/styles.css)`; link Google no `[.hero__google-chip](index.html)` (URL longa já definida); estrelas em `[assets/images/hero-stars.svg](assets/images/hero-stars.svg)`; chaves `howItWorksBackToTop` / `howItWorksBackToTopAria` em `[js/i18n.js](js/i18n.js)`.

## Implementação proposta

### 1. HTML (`index.html`)

- Trocar a secção para algo como `section#testimonials.section.section--testimonials` (ou `section--testimonials` + inner com `max-width` alinhado ao mobile artboard, **padding horizontal 2rem** como em `[.section--how-it-works .how-it-works__inner](css/styles.css)`).
- Estrutura sugerida:
  - **Eyebrow** (`<p>`) com `data-i18n` em duas linhas (espelhar quebra do Figma) ou uma chave por linha.
  - `**h2#testimonials-title**` com o título longo do Figma (vários `<span class="…">` com `data-i18n` por linha), substituindo o uso visível de `sectionTestimonials` como único título — a âncora `#testimonials` e o item de menu “Depoimentos” mantêm-se válidos.
  - **Cabeçalho + “Ver todos”**: flex/grid com link `<a>` para o **mesmo** URL do `.hero__google-chip`, `target="_blank"`, `rel="noopener noreferrer"`, `data-i18n-aria-label="googleReviewsAriaLabel"`, texto `data-i18n` novo (ex.: `testimonialsViewAll`) + `sr-only` com `googleReviewsSrOnly`.
  - **Carrossel**: `div` com `role="region"` + `aria-roledescription` / `aria-label` (chave i18n, ex.: `testimonialsCarouselAriaLabel`), lista horizontal (`<ul>` ou conjunto de `<article>`) dentro de um contentor `overflow-x: auto` com **scroll-snap** (`scroll-snap-type: x mandatory` no track, `scroll-snap-align: center` ou `start` nos slides).
  - **Cada slide**: cartão com marcação semântica (ex.: `<article class="testimonials__card" aria-labelledby="…">`), estrelas via `<img src="assets/images/hero-stars.svg" alt="">`, citação `<blockquote>` ou `<p>` conforme preferência (se `blockquote`, `cite`/autor em footer do cartão).
  - **Paginação**: `<div role="tablist">` com botões `type="button"` por slide **ou** `role="group"` com botões que fazem `scrollIntoView` no slide — cada botão com `aria-label` (ex.: “Depoimento 1 de 5”) e estado ativo com `aria-current="true"` no slide visível.
  - **Topo**: `<a href="#main" class="testimonials__back-to-top">` espelhando markup do [link Topo em “Como funciona”](index.html) (ícone SVG + texto), reutilizando `data-i18n="howItWorksBackToTop"` e `data-i18n-aria-label="howItWorksBackToTopAria"` para não duplicar strings.

### 2. CSS (`css/styles.css`)

- Nova classe de secção (ex.: `.section--testimonials`): fundo sólido `#74b6f2` (ou variável `--hiw-gradient-end`), `padding-block` harmonizado com a transição visual após `[.section--how-it-works](css/styles.css)` (evitar “salto” estranho de cor).
- BEM sob prefixo `testimonials__`: eyebrow, título (reutilizar valores próximos de `.how-it-works__title` / `.how-it-works__eyebrow` onde fizer sentido), link “Ver todos” (branco, sublinhado; `:focus-visible` alinhado ao [bloco existente](css/styles.css) ~L121), track do carrossel, cartão exterior/interior, tipografia serif/sans, paginação.
- **Cartões**: larguras em `rem` derivadas do Figma (322px → ~20.125rem outer; gap entre slides ~1rem); `scroll-padding-inline` no track para o snap centralizar bem no viewport estreito.
- `**prefers-reduced-motion**`: desativar ou suavizar comportamento dependente de scroll animado se necessário (o projeto já usa esta media query noutros sítios — seguir o mesmo padrão).
- **Desktop (`min-width: 64rem`)**: layout mínimo aceitável na mesma entrega — por exemplo carrossel centrado com `max-width` igual ao resto do site **ou** grelha de 2–3 cartões sem scroll; evitar regressão de leitura (texto branco sobre azul precisa de contraste verificado no título e no link).

### 3. Tipografia (`index.html` `<head>`)

- Acrescentar **Source Serif 4** ao `fonts.googleapis.com` (peso 600 ou equivalente ao “SemiBold” do Figma), mantendo Inter existente; definir `--font-testimonials-quote` (ou nome curto) em `:root` e usar só no título da citação dentro do cartão.

### 4. Imagens

- **Avatar**: o MCP devolve URLs temporárias; na implementação, **descarregar** o asset do avatar para `assets/images/` (ex.: `testimonial-julia-rocha.jpg` ou nome neutro) com `curl` e referenciar no HTML — evita links que expiram em ~7 dias.
- Estrelas: reutilizar `[hero-stars.svg](assets/images/hero-stars.svg)` (já no repositório).

### 5. i18n (`js/i18n.js`)

- Novas chaves em **pt-BR**, **en**, **es** para: eyebrow (1–2 linhas), título (4 linhas como no Figma), `testimonialsViewAll`, rótulo acessível do carrossel, rótulos “slide X de Y” se usados, e **conteúdo por slide** (citação, corpo, nome do autor) — p.ex. `testimonialsSlide1Quote`, `testimonialsSlide1Body`, `testimonialsSlide1Author`, … até N slides (Figma mostra **5** pontos; usar 3–5 slides reais ou placeholders coerentes em três idiomas).
- Manter `sectionTestimonials` para contextos que ainda façam sentido ou redirecionar uso apenas para `sr-only` se necessário; garantir que não há strings longas duplicadas no HTML sem passar pelo catálogo (`[.cursor/rules/i18n-seo.mdc](.cursor/rules/i18n-seo.mdc)`).

### 6. JavaScript (`js/main.js`)

- Função `initTestimonialsCarousel()` (nome ajustável): inicializar só se existir o track e os botões de paginação.
  - Sincronizar **scroll** ↔ **estado ativo** dos botões (`aria-current`, classe CSS para a pílula) via `scroll` (com `requestAnimationFrame` throttle, padrão já usado em `initHowItWorksChatPin`) **ou** `IntersectionObserver` nos slides com `root` = viewport do scroll.
  - Em `click` nos botões: `element.scrollIntoView({ behavior: ..., inline: "nearest" })` respeitando `prefers-reduced-motion`.
- Registar em `init()` ao lado das outras inicializações.

### 7. Acessibilidade e SEO

- Foco visível nos links e botões de paginação (reutilizar seletores `:focus-visible` agregados existentes ou acrescentar `testimonials__*` ao mesmo bloco).
- Link externo “Ver todos”: mesmo padrão de acessibilidade que o chip Google (`aria-label` + texto “abre em nova aba”).
- Não adicionar `og:image` nem meta duplicados ([regra do projeto](.cursor/rules/i18n-seo.mdc)).

### 8. Commit

- Um commit atómico sugerido: `feat(landing): add mobile testimonials section from Figma` (ou `feat(testimonials): …` se preferirem scope mais estreito), incluindo HTML/CSS/JS/i18n e ficheiro de imagem do avatar.

## Diagrama (fluxo do carrossel)

```mermaid
flowchart LR
  userScroll[User swipe or scroll]
  userClick[User taps dot]
  track[Scroll track]
  slides[Slides snap]
  dots[Pagination buttons]
  userScroll --> track
  track --> slides
  userClick --> track
  slides --> dots
```



## Riscos / decisões

- **Conteúdo real vs. placeholder**: o copy do Figma está em pt-BR; para `en`/`es` traduzir de forma natural (não tradução literal forçada se soar estranho em contexto de saúde).
- **Número de slides**: alinhar com os 5 indicadores do Figma ou reduzir a 3–4 se não houver copy — os indicadores devem refletir o número real de slides no DOM.

