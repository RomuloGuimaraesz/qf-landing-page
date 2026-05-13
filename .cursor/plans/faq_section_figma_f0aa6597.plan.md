---
name: FAQ section Figma
overview: "Substituir o placeholder de `#faq` por uma seção completa alinhada ao frame mobile Figma (7459:452): tipografia, fundo azul, bloco com vidro/gradiente, acordeão com 7 perguntas e link “Topo”, com cópia e respostas em `pt-BR` / `en` / `es` e estilos espelhando os padrões de Depoimentos e Como Funciona."
todos:
  - id: html-faq
    content: "Substituir placeholder #faq por markup .section--faq, eyebrow, h2, 7× details/summary, back-to-top"
    status: completed
  - id: css-faq
    content: Estilos mobile Figma + breakpoint 64rem; ícone local; focus-visible; reduced-motion
    status: completed
  - id: i18n-faq
    content: Chaves pt-BR/en/es para eyebrow, título, 7 perguntas e 7 respostas neutras
    status: completed
isProject: false
---

# Plano: seção FAQ (Figma 7459:452)

## Referência de design

- Arquivo: [Figma — node `7459:452](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7459-452)` (frame mobile **“iPhone 16 & 17 Pro - 2”**).
- **Fundo**: `#74b6f2`, já mapeado no projeto como `[--hiw-gradient-end](css/styles.css)` (mesma base visual de `[section--testimonials](css/styles.css)`).
- **Cabeçalho**: duas linhas de eyebrow (Inter Medium, ~20px, branco, line-height ~35px) + título **“Dúvidas frequentes”** (Inter Semibold ~32px, branco) — corrigir o typo do Figma (“Frequêntes”).
- **Acordeão**: container externo com cantos grandes (~~44px), `backdrop-filter` + gradiente sutil branco; linhas brancas (~~60px altura no mock), texto da pergunta preto ~12px semibold, ícone de expandir à direita (no código: **SVG local** ou ícone existente em `[assets/icons/](assets/icons/)`, **não** usar URLs `figma.com/api/mcp/asset` — expiram em ~7 dias, contra as regras do repo).
- **“Topo”**: mesmo padrão já usado em Depoimentos — reutilizar classes `[how-it-works__back-to-top](index.html)` (e ícone SVG inline) com `href="#main"` e chaves `howItWorksBackToTop` / `howItWorksBackToTopAria` (evita duplicar strings).
- **“Fale com o terapeuta”** no mock: é o **CTA global** já implementado (`[#how-it-works-chat-tab](index.html)` no mobile após o hero; `[hero__chat-bubble](css/styles.css)` no desktop). **Não** duplicar esse bloco dentro da FAQ.

**Desktop**: o link só traz o frame mobile. No `64rem`, seguir a mesma lógica que `[section--testimonials](css/styles.css)`: `max-width` / `padding-inline` com `--hero-desktop-pad-inline`, tipografia maior, eyebrow em linha única (padrão `how-it-works__eyebrow-line` + `::after`).

## HTML (`[index.html](index.html)`)

- Trocar o bloco atual (linhas ~744–748) por uma estrutura análoga a Depoimentos:
  - `section#faq.section.section--faq` com `aria-labelledby="faq-title"`.
  - Wrapper `.faq` > `.faq__inner` (mesma ideia de `[testimonials__inner](index.html)`: `max-width: 25.125rem` no mobile, alinhado ao restante).
  - Eyebrow: `<p class="faq__eyebrow">` com duas `<span class="faq__eyebrow-line">` + `data-i18n`.
  - Título visível: `<h2 id="faq-title" class="faq__title">` (evitar depender só de `[.section h2](css/styles.css)` genérico).
  - Lista de **7** itens na ordem do Figma:
    1. Esse trabalho substitui consulta médica?
    2. O que é avaliação iridológica integrativa?
    3. Meus dados estão seguros?
    4. Quanto custa?
    5. Quanto tempo demora para o laudo?
    6. Como enviar a foto da íris?
    7. Como funciona o atendimento?
  - **Acordeão nativo**: cada item = `<details class="faq__item">` + `<summary class="faq__summary">` (pergunta + ícone `aria-hidden`) + `<div class="faq__panel">` com resposta em `<p>` e `data-i18n` nas respostas. Opcional: `name="faq"` em todos os `<details>` para comportamento exclusivo (um aberto por vez), alinhado ao mock visual; documentar trade-off (UX vs. comparar respostas).
  - Acessibilidade: `summary` com texto claro; foco `:focus-visible` nos estilos; sem JS obrigatório.

## CSS (`[css/styles.css](css/styles.css)`)

- Novo bloco **após** estilos de testimonials (ou agrupado com seções “azuis”):
  - `.section--faq`: `background: var(--hiw-gradient-end)`, `padding-block` coerente com testimonials.
  - `.faq__eyebrow`, `.faq__title`: espelhar tokens de `[testimonials__eyebrow](css/styles.css)` / `[section--testimonials .testimonials__title](css/styles.css)` com tamanhos do Figma no mobile.
  - `.faq__shell` (outer) + `.faq__list` (inner): bordas ~2.75rem, `backdrop-filter: blur(8px)`, gradiente vertical rgba branco; gap ~0.5rem entre itens.
  - `.faq__summary`: flex, alinhamento pergunta + ícone; `list-style: none` + `::-webkit-details-marker { display: none }` onde necessário.
  - Estado `[open]`: ícone rotação ou troca (minus vs chevron) via CSS.
  - Painel: padding inferior, cor `[var(--color-text-muted)](css/styles.css)`, tamanho de leitura confortável (~0.875–1rem).
  - Incluir `.faq__back-to-top` reutilizando `.how-it-works__back-to-top` (margem superior).
  - `@media (min-width: 64rem)`: ampliar inner, título, espaçamentos; reutilizar padrão de eyebrow em linha única como em HIW/testimonials desktop.
  - `[prefers-reduced-motion](css/styles.css)`: desativar transição do ícone / abertura se houver `transition`.

## i18n (`[js/i18n.js](js/i18n.js)`)

- Adicionar chaves para **pt-BR**, **en**, **es**:
  - Eyebrow: `faqEyebrowLine1`, `faqEyebrowLine2`.
  - Título: `faqTitle` (ou `faqTitleLine1` se preferir consistência com outras seções).
  - Pares `faqNQuestion` / `faqNAnswer` para N = 1…7.
- Respostas: texto **neutro**, alinhado ao posicionamento do site (avaliação integrativa, privacidade, prazos, processo), **sem promessas médicas** nem substituição de consulta (coerente com `[.cursor/rules/i18n-seo.mdc](.cursor/rules/i18n-seo.mdc)` e tom YMYL).
- Manter `[sectionFaq](js/i18n.js)` para navegação curta “FAQ”; o `h2` visível usa a nova chave do título longo (como Depoimentos não usa `sectionTestimonials` no `h2` visível).

## JS

- **Nenhum script novo** se `<details>/<summary>` forem suficientes.
- Não alterar `[initHowItWorksChatPin](js/main.js)` salvo necessidade comprovada de z-index por sobreposição do painel FAQ (improvável).

## Entregáveis e commit

- Arquivos tocados: `[index.html](index.html)`, `[css/styles.css](css/styles.css)`, `[js/i18n.js](js/i18n.js)`.
- Commit sugerido: `feat(landing): implement FAQ section from Figma mobile` (ou `feat(faq): …` com escopo aceito pelo projeto).

## Opcional (fora do escopo mínimo)

- Se quiser rich result: `FAQPage` em JSON-LD só se as respostas forem revisadas para factualidade; alinhar com regras de structured data do projeto.

