---
name: How it works mobile
overview: Substituir o placeholder da seção `#how-it-works` por markup e estilos mobile-first alinhados ao frame Figma `7450:281`, com strings em `js/i18n.js` (pt-BR / en / es), ícones em `assets/icons/how-it-works*` (sem URLs MCP), medidas e anotações do Figma aplicadas no CSS, e CTA flutuante só em viewport estreito para não duplicar o bubble do hero no desktop.
todos:
  - id: html-structure
    content: Substituir conteúdo de `#how-it-works` em index.html (eyebrow, h2, ol de passos, CTA fixa mobile, link Topo)
    status: completed
  - id: css-mobile
    content: Adicionar estilos mobile-first em css/styles.css + breakpoint desktop (esconder CTA duplicada)
    status: completed
  - id: i18n-keys
    content: Adicionar todas as chaves pt-BR/en/es em js/i18n.js
    status: completed
  - id: assets
    content: Versionar `assets/icons/how-it-works*.svg` e ícone de Topo (inline ou ficheiro em assets/icons)
    status: completed
isProject: false
---

# Implementar “Como funciona” (mobile-first) a partir do Figma

## Referência de design

- Arquivo: [Figma — Untitled, node `7450:281](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7450-281)`
- Estrutura a espelhar no mobile: fundo em gradiente (topo claro → azul), eyebrow, título branco em 3 linhas, 3 cards com vidro, badge do passo, ícone grande rotacionado à direita (decorativo), botão pill “Topo” com ícone, aba vertical escura “Fale com o terapeuta” com blur.

### Ícones (repositório)

- Usar **exclusivamente** os SVG já previstos em `[assets/icons/](assets/icons/)` com prefixo `**how-it-works**`: mapear por passo (ex. passo 1 perguntas → `how-it-works-check-icon.svg`, passo 2 íris → `how-it-works-camera-icon.svg`, passo 3 laudo → `how-it-works-report-icon.svg` — confirmar visual na implementação).
- **Não** usar URLs temporárias do MCP/Figma em `src`; tudo versionado em `assets/icons/how-it-works*.svg`.

### Medidas e tokens do frame (node `7450:281` / filhos — artboard ~402px)

- **Fundo da área:** gradiente vertical partindo de branco para `#74b6f2` (conforme camada “iPhone / how-it-works” no Figma); alinhar padding horizontal do conteúdo a **32px** (`2rem`) como referência principal do layout mobile.
- **Eyebrow (“Identifique padrões…”):** cor `#0d4f8a`, Inter **500**, **20px**, line-height **35px**, `text-shadow: 0 1px 2px rgba(0,0,0,0.25)`.
- **Título principal (3 linhas):** Inter **600**, **32px**, line-height **45px**, branco, mesma sombra de texto.
- **Cards:** largura **338px**, altura **244px**, `border-radius` **44px**, `border: 1px solid #fff`, `backdrop-filter: blur(8px)`, gradiente de preenchimento de `rgba(255,255,255,0.06)` (topo) a `rgba(255,255,255,0.25)` (base); empilhamento com **~24px** de intervalo vertical entre cartões (valores absolutos no Figma: ~293 / ~561 / ~829 para o topo de cada cartão — validar no Dev Mode ao implementar).
- **Badge do número:** cápsula externa **56×56px** com fundo `rgba(255,255,255,0.25)` e `border-radius` **64px**; círculo interno **40×40px** branco, sombra `0 1px 4px -2px rgba(0,0,0,0.25)`; dígito **20px**, Inter **600**, cor `**#1580e0**`.
- **Texto do passo (card):** Inter **600**, **28px**, branco, `text-shadow: 0 1px 2px rgba(0,0,0,0.25)`; ícone decorativo com **rotação ~-20deg** (no Figma, `-rotate-20`); respeitar `prefers-reduced-motion` ao aplicar rotação.
- **Aba “Fale com o terapeuta”:** fundo `rgba(0,0,0,0.5)`, `backdrop-filter: blur(8px)`, cantos superiores **16px** no bloco horizontal de referência (**213×44px** antes da rotação para vertical); texto **12px** Inter **500** branco; ícone do chat **28px** (reutilizar `assets/icons/bubble-chat-icon.svg` como no hero, se coincidir com o design).
- **Botão “Topo”:** tracinho pill **128×64px**, `border-radius` **64px**, borda **1px** branca; ícone circular **48px** à esquerda do rótulo; texto **16px** Inter **600** branco.

### Anotações de desenvolvimento (Figma)

- **Obrigatório:** no componente `chat-bot-bubble`, anotação explícita — posicionar o CTA “Fale com o terapeuta” a **64px do fundo do viewport** no mobile. Implementar com `position: fixed` + `bottom: 64px` (equivalente exato à anotação) no breakpoint estreito, não apenas como margem dentro da secção.
- Revisar o painel de **Dev Mode / inspeção** no Figma para quaisquer outras anotações adicionadas ao frame; incorporar-as da mesma forma (comportamento, não `data-development-annotations` no HTML final).

## Estado atual no código

- `[index.html](index.html)`: `#how-it-works` é só um `[h2](index.html)` genérico com `data-i18n="sectionHowItWorks"`.
- `[css/styles.css](css/styles.css)`: tokens úteis já existem (`--hero-blue`, `--hero-blue-dark`, `--font-hero`, Inter 300/500/600 no `<head>`).
- `[js/i18n.js](js/i18n.js)`: `textContent` apenas em `data-i18n` — cada linha de copy precisa de **elemento próprio** ou chave separada (padrão igual ao hero com vários `data-i18n`).
- `[js/main.js](js/main.js)`: sem lógica de “voltar ao topo”; dá para usar `<a href="#main">` (já há `scroll-behavior: smooth` em `html`) + `data-i18n-aria-label` para o rótulo acessível.
- **Ícones dos cards:** ver secção **Ícones (repositório)** acima — ficheiros `assets/icons/how-it-works*.svg` (alguns ainda por versionar no Git).
- **Ícone “Topo”:** não há asset no repo; opções aceitáveis: SVG inline mínimo (seta para cima) no HTML ou um único ficheiro `assets/icons/...` exportado do asset `imgFrame133` do MCP na fase de implementação.

## Alterações por ficheiro

### 1. `[index.html](index.html)`

- Na secção `#how-it-works`, substituir o conteúdo interior por:
  - wrapper com classe BEM coerente com o projeto (ex.: `how-it-works` + `section section--how-it-works` ou `section` + modificador dedicado).
  - **Eyebrow:** `<p>` com classes tipográficas, várias linhas com `data-i18n` por linha (ex. `howItWorksEyebrowLine1` / `Line2`).
  - **Título da secção:** um único `<h2 id="how-it-works-title">` com três filhos (linhas) com `data-i18n` (`howItWorksTitleLine1` … `Line3`) — mantém `aria-labelledby="how-it-works-title"` na `<section>` e alinha o nome acessível da secção ao título visível do Figma (o texto “Como Funciona” continua só na navegação via `navHowItWorks`).
  - **Passos:** `<ol class="how-it-works__steps">` com 3 `<li>`, cada um com número (visível), texto (1–2 elementos com `data-i18n` por card), e `<img src="assets/icons/how-it-works-....svg">` conforme o passo (prefixo fixo `how-it-works` na pasta `assets/icons`).
  - **CTA terapeuta (mobile):** `<a href="#contact">` reutilizando `data-i18n="chatTherapistCta"` e `data-i18n-aria-label="chatTherapistAriaLabel"` (já existem), estrutura semelhante ao `[hero__chat-bubble](index.html)` mas com classes/layout da aba vertical do Figma; marcar com classe específica para esconder em `min-width: 64rem` (no desktop o `[hero__chat-bubble](css/styles.css)` já é exibido).
  - **Topo:** `<a href="#main" class="...">` com texto `data-i18n="howItWorksBackToTop"` e `data-i18n-aria-label="howItWorksBackToTopAria"` (novas chaves).

### 2. `[css/styles.css](css/styles.css)`

- Bloco **mobile-first** (default): aplicar as **medidas e tokens** listados acima (converter px → `rem` onde fizer sentido com o resto do projeto, mantendo proporções do frame **402px** de largura).
- Cards com `overflow: hidden`, sombra de texto no título branco; ícone decorativo com `position: absolute` + `transform: rotate(-20deg)` (respeitar `[prefers-reduced-motion](css/styles.css)` — sem rotação ou sem animações se houver).
- `**.how-it-works__chat-tab` (ou nome final):** `position: fixed`, `right: 0`, `bottom: 64px` (anotação Figma), `z-index` abaixo do skip-link mas acima do conteúdo; dimensões da aba alinhadas ao bloco **213×44px** e rotação **-90deg** do Figma; texto legível após rotação no wrapper (só visual; o link mantém foco retangular — aceitável).
- `**@media (min-width: 64rem)`:** ocultar a aba fixa; opcionalmente ajustar largura máxima / grid dos cards para não ficar “full bleed” estilo telefone — pode ser mínimo nesta fase (ex. `max-width` + centrado) já que o foco é mobile; evitar grandes refactors noutras secções.

### 3. `[js/i18n.js](js/i18n.js)`

- Adicionar chaves em **pt-BR**, **en** e **es** para: eyebrow (2 linhas), título (3 linhas), textos dos 3 passos (2 linhas onde o Figma quebra), `howItWorksBackToTop`, `howItWorksBackToTopAria`.
- Manter `sectionHowItWorks` para a navegação / eventual uso futuro; o `h2` visível da secção deixa de usar essa chave.

### 4. Assets / Git

- Incluir no commit os ficheiros `assets/icons/how-it-works-*.svg` (e o ícone de “Topo”, se for ficheiro novo).
- **Não** depender dos URLs temporários do MCP em produção; só usar como referência visual na implementação.

## Acessibilidade e i18n (checklist)

- Uma hierarquia de títulos clara: um `h2` por secção.
- Lista ordenada `<ol>` para os passos.
- `:focus-visible` herdado de estilos globais; garantir contraste do texto na aba fixa e nos cards.
- Copy só via catálogo `LOCALES`; `lang` continua a ser atualizado por `applyDocumentStrings`.

## Commit (após aprovação do plano)

- Mensagem sugerida: `feat(landing): implement how-it-works section for mobile` (ou `feat(how-it-works): ...` se preferirem esse scope).

