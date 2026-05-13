---
name: Hero desktop + header
overview: "Implementar a primeira dobra em desktop alinhada ao Figma (7442:238), usando medidas do ficheiro + anotações de desenvolvimento; novo breakpoint só em min-width para não quebrar mobile e media queries já existentes."
todos:
  - id: figma-desktop-spec
    content: "Antes de codar: get_design_context + screenshot; no Figma Dev/Inspect copiar medidas dos layers (W/H/X/Y, padding, gap, font) e transcrição das dev annotations"
    status: pending
  - id: non-regression-breakpoint
    content: "CSS/JS: alterações desktop apenas dentro do novo min-width; validar hero mobile, 40rem, 48rem, drawer, qf-cta, i18n, scroll-margin"
    status: pending
  - id: i18n-new-strings
    content: "js/i18n.js: chaves pt-BR/en/es para lede longo desktop, chip 5/5 Google, headline se fragmentos mudarem; chat bubble se incluir"
    status: pending
  - id: html-nav-move
    content: "index.html: nav único na barra; painel só mobile; ids aria-controls; blocos hero/markup alinhados ao frame"
    status: pending
  - id: css-header-desktop
    content: "styles.css: barra desktop 60px, rgba+backdrop-blur; logo símbolo + wordmark; links; seletor idioma; mobile overlay"
    status: pending
  - id: css-hero-desktop
    content: "styles.css: dobra 667px @1200, padding 80px, tipografia 40px/14px, máscara radial Figma, fundo olho+rotação, CTA 338×64"
    status: pending
  - id: js-drawer-state
    content: "main.js: seletores + desktop sem hidden no nav; reset resize se necessário; idioma dropdown se for interativo"
    status: pending
  - id: optional-chat-bubble
    content: "Opcional: tertiary chat-bot-bubble (canto inferior direito) com mesmas regras a11y que botões"
    status: pending
  - id: qa-a11y-hero-desktop
    content: "Testar teclado, foco, contraste, i18n, âncoras; screenshot Figma + checklist não-regressão mobile/tablet"
    status: pending
isProject: false
---

# Hero desktop + header (Figma 7442:238)

## Referência de design (obrigatória)

- **Figma (Dev):** [quantica-funcional-landing-page-above-the-fold-desktop](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7442-238&m=dev) — **node-id `7442:238`** (no MCP: `7442:238`).
- **Frame principal:** `Frame 146` (**1200 × 667** px) — dobra “above the fold” desktop.
- **Implementação:** usar **`get_design_context`** + **`get_screenshot`** neste node no início da implementação; o código React/Tailwind devolvido é só **referência**; traduzir para HTML semântico, CSS mobile-first em [`css/styles.css`](css/styles.css) e JS em [`js/main.js`](js/main.js), sem Tailwind.
- **Assets:** URLs `figma.com/api/mcp/asset/...` expiram (~7 dias). **Exportar** ícones/imagens necessários para [`assets/`](assets/) com caminhos relativos (regra do repo), reutilizando ficheiros já existentes quando coincidirem (ex.: logo QF, estrelas).

## Medidas e anotações no Figma (obrigatório)

- **Duas fontes de verdade no mesmo ficheiro** (node `7442:238`):
  1. **Medidas dos layers** — no modo **Dev / Inspect**, ler para cada elemento relevante: largura, altura, posição (x/y relativos ao frame **1200×667**), `padding`, `gap`, `border-radius`, `font-size`, `line-height`, `letter-spacing`, cores e opacidades tal como aparecem no painel de propriedades (não substituir por “valores redondos” se o desenho tiver valores explícitos).
  2. **Anotações de desenvolvimento** — campos do tipo *development annotations* / notas coladas no node (ex.: bloco de CSS no CTA, texto no *chat-bot-bubble*): **replicar literalmente** no CSS/HTML quando não conflituarem com acessibilidade; se houver conflito, documentar a exceção no PR/commit.
- **Sincronizar** a tabela “Hierarquia relevante” deste plano com o que o Inspect mostrar no ficheiro atual (o design pode evoluir; o frame `7442:239` / `7442:238` é a referência).
- **Registo:** ao implementar, manter uma lista curta (comentário no PR ou nota no commit) com tokens CSS escolhidos ↔ valores Figma, para QA e regressões futuras.

## Hierarquia relevante (metadata 7442:238)

| Node (nome) | Notas |
|-------------|--------|
| `7442:239` Frame 146 | Viewport desenho **1200×667** |
| `7442:240` main-nav | **60px** altura, largura 1200; `backdrop-blur` **8px**, `background: rgba(0,0,0,0.25)` |
| `7442:247` qf-logo | Símbolo + wordmark “Quântica” / “Funcional” (duas linhas) |
| `7442:243` site-nav-links | “Como Funciona”, “Depoimentos”, “FAQ” — Inter **Light** 14px |
| `7443:302` / `7442:256`… | Idioma **PT** + bandeira + chevron (dropdown visual; definir comportamento acessível: p.ex. link para `#language` + mesmo padrão i18n que o site já usa) |
| `7442:266` hero-eye-photo | Imagem olho grande com **rotação ~-7°** e posicionamento absoluto (converter para `<img>` + `transform` / `object-fit`, com `prefers-reduced-motion`) |
| `7442:267` mask | Sobreposição **1200×667** com gradiente radial complexo (no Dev Mode vem como SVG `data:image/svg+xml` com `matrix(...)`); **aproximar** em CSS com `radial-gradient` + ajuste fino até bater com screenshot |
| `7442:268` social-proof | Chip **255×32**, cantos 40px; texto **“5/5 Avaliações no Google”** (copy diferente do chip mobile atual — **novas chaves i18n**) |
| `7442:280` headline | Headline em **40px**; palavras accent **#459EED** + sombra `0 4px 48px #0D4373`; resto branco Inter Medium + sombra `0 2px 4px rgba(0,0,0,0.5)`; quebras de linha **não** são as mesmas do mobile — fragmentos `data-i18n` por idioma ou chaves novas só para desktop via media/container (preferir **mesmo `h1`** com classes por breakpoint a duplicar título) |
| `7442:288` lede | Bloco **480px** largura, **14px**, duas linhas de copy longa (Iridologia + IA) — **substituir/estender** `heroLede` no desktop ou chaves `heroLedeDesktop` / `heroLedeDesktopLine2` conforme catálogo |
| `7442:293` cta-button | **338×64**, `border-radius: 64px`, borda `1px solid rgba(255,255,255,0.2)`, gradiente **92deg** #459EED → #0D4F8A, sombra `0 4px 40px -8px #459EED` (anotações Dev no Figma) — alinhar [`qf-cta-button`](js/qf-cta-button.js) / wrapper `.hero__cta` |
| `7442:297` chat-bot-bubble | **Opcional** nesta entrega: canto inferior direito, `border-radius: 16px 16px 0 0`, `rgba(0,0,0,0.5)` + `backdrop-filter: blur(8px)`; copy “Fale com o terapeuta” |

## Escopo confirmado (produto)

- **Desktop (≥ breakpoint acordado, p.ex. 64rem ou 75rem):** layout e estilo conforme **7442:238** (centrar conteúdo **1200** no viewport largo com `max-width` + `margin-inline: auto` onde fizer sentido).
- **Mobile:** manter dobra e drawer atuais; **um único `<nav>`** — links no overlay no telemóvel, mesma lista em linha no desktop (sem duplicar âncoras).

## Novo breakpoint e não regressão (crítico)

- O layout e tipografia **já implementados** (hero mobile ~402, header com blur 88px, `@media (min-width: 40rem)` e `(48rem)` no [`css/styles.css`](css/styles.css), chip Google atual, [`qf-cta-button`](js/qf-cta-button.js), [`js/main.js`](js/main.js) drawer, [`js/i18n.js`](js/i18n.js)) devem **continuar a comportar-se como hoje** em viewports **abaixo** do novo breakpoint desktop.
- **Regra de ouro:** alterações visuais e estruturais do desktop ficam **apenas** dentro de um único `@media (min-width: …)` novo (ou `min-width` ligeiramente superior ao último breakpoint existente, p.ex. acima de `48rem`, para não sobrepor regras atuais de tablet). **Não** reescrever as regras *base* (fora de media queries) de forma que mudem o mobile, salvo correção de bug acordada.
- **Antes de merge:** testar larguras típicas **360px**, **768px**, **1200px+**; confirmar que `@media (min-width: 40rem)` e `(48rem)` não foram quebrados (especialmente `.hero__content`, `.hero__headline`, `.hero__bg-img`, secções com `scroll-margin-top`).
- **JS:** qualquer lógica nova (resize, idioma) não pode impedir o drawer de abrir/fechar no mobile nem `applyDocumentStrings` / `qf:i18n-applied` de atualizar o CTA.

## 1. HTML

- Reestruturar **header**: `nav` dentro da barra; remover dependência de `site-header__panel` como único sítio dos links; manter `id`/`aria-controls` compatíveis com [`js/main.js`](js/main.js).
- **Wordmark** “Quântica / Funcional” ao lado do símbolo no desktop (markup semântico: texto no `a` do logo ou `span` com `aria-hidden` se redundante — evitar dois links iguais).
- **Hero:** ajustar estrutura só se necessário para o layout desktop (ex.: wrapper para alinhar conteúdo a **80px** do frame); manter **um `h1`** com significado completo por idioma.
- **CTA:** manter [`qf-cta-button`](js/qf-cta-button.js); props `i18n-key` / `scroll-target` conforme já definido.

## 2. CSS

- Tokens novos/alinhados: `--hero-header-h-desktop: 60px`, `--hero-fold-height-desktop: 667px` (ou `min-height` fluido **até** 667px no breakpoint, conforme decisão de “pixel-perfect vs. altura viewport”).
- **Header desktop:** estilos extraídos do `main-nav` Figma; **header mobile:** manter blur/altura atuais ou harmonizar (documentar diferença se 88px mobile vs 60px desktop).
- **Hero desktop:** camadas `hero__bg` / `hero__mask` / `hero__content`; posicionamento olho + máscara; tipografia e `max-width` do lede **480px**; `.hero__cta` `max-width: 338px` onde aplicável.
- **Mobile-first:** regras base **fora** de media query permanecem as da implementação atual que já funciona; **só** o novo bloco `@media (min-width: …)` aplica o layout **7442:238** (medidas + dev annotations). Evitar duplicar seletores no meio do ficheiro que alterem o mesmo property fora do media desktop.

## 3. JavaScript

- Drawer: desktop **não** aplica `hidden` ao `nav`; toggle **oculto** por CSS; ao redimensionar, fechar drawer se necessário (só se surgir bug de estado).
- Se o controlo de idioma for **dropdown** real: teclado, `aria-expanded`, foco (pode reutilizar lógica de locale existente + [`js/i18n.js`](js/i18n.js)); se for **link** para `#language`, menos JS.

## 4. i18n

- Novas entradas em **pt-BR, en, es** para: chip “5/5…”, lede longo (e eventual segunda linha), texto do chat se implementado; headline se os fragmentos desktop divergirem do mobile por idioma.
- Manter [`data-i18n`](js/i18n.js) e disparo [`qf:i18n-applied`](js/i18n.js) para [`qf-cta-button`](js/qf-cta-button.js).

## 5. Acessibilidade

- Ordem de foco: logo (um destino) → nav → idioma → conteúdo hero → CTA → (chat se existir).
- Contraste no header com blur escuro; `:focus-visible` visível.
- `prefers-reduced-motion`: evitar animação desnecessária na rotação do fundo.

## 6. QA

- Comparar **screenshot** do node `7442:238` com build local em **1200px** largura; conferir **pixel a pixel** (ou tolerância acordada) com as medidas do Inspect + anotações de desenvolvimento.
- **Não regressão (obrigatório):**
  - ~**390px**: hero mobile, máscara/fundo, chip, headline em várias linhas, `qf-cta-button` → scroll `#contact`, menu hamburger + Escape.
  - **40rem / 48rem**: regras existentes (padding, `hero__headline` clamp, `hero__bg-img` `object-position`) sem alteração visual inesperada.
  - **Desktop:** nav inline, altura barra 60px, wordmark, CTA 338×64, lede largura ~480px conforme Figma.
- Trocar **pt-BR / en / es**: copy desktop (se chaves novas) + CTA + links de navegação.

```mermaid
flowchart TB
  subgraph figma [Figma 7442:238]
    Spec[get_design_context + screenshot]
  end
  subgraph code [Repo vanilla]
    HTML[index.html]
    CSS[css/styles.css]
    JS[js/main.js + i18n]
  end
  Spec --> HTML
  Spec --> CSS
  Spec --> JS
```
