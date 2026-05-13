---
name: Web component CTA
overview: Extrair o botão hero atual para um custom element em classe (`HTMLElement`), mantendo o markup interno em light DOM para reaproveitar o CSS existente e integrar i18n + scroll sem quebrar o fluxo atual do site.
todos:
  - id: add-qf-cta-js
    content: "Criar js/qf-cta-button.js: classe QfCtaButton, render light DOM, observedAttributes, i18n + scroll"
    status: completed
  - id: i18n-event
    content: Disparar evento ao fim de applyDocumentStrings em js/i18n.js
    status: completed
  - id: wire-html
    content: Trocar botão hero em index.html por <qf-cta-button> e incluir script na ordem correta
    status: completed
  - id: main-scroll
    content: Remover/generalizar initHeroCtaScroll em js/main.js
    status: completed
isProject: false
---

# Web component para o CTA pill (ex-`button--hero-cta`)

## Contexto atual

- Markup em `[index.html](index.html)` (linhas ~145–162): `<button class="button button--hero-cta">` com `data-scroll-target="contact"`, `data-i18n="ctaAssessment"` no span da label e ícone SVG.
- Estilos em `[css/styles.css](css/styles.css)` (`.button`, `.button--hero-cta`, `__label`, `__icon`) — pensados para um `<button>` com essas classes.
- `[js/main.js](js/main.js)`: `initHeroCtaScroll()` usa `getElementById("hero-cta-contact")` e lê `data-scroll-target`.
- `[js/i18n.js](js/i18n.js)`: `applyDocumentStrings()` atualiza **apenas** nós no documento com `[data-i18n]` via `document.querySelectorAll` — **não atravessa Shadow DOM**.

## Decisão recomendada: light DOM (sem shadow root)

Renderizar o `<button class="button button--hero-cta">…</button>` **como filho direto do custom element** no `connectedCallback` (ou idempotente com flag `_rendered`). Assim:

- O CSS global continua válido sem duplicar regras nem `::part()`.
- Opcionalmente ainda é possível usar um `<span data-i18n="…">` **fora** do shadow (se no futuro houver shadow + slot, o slot mantém o nó no light DOM; hoje não é necessário).

## API do componente (classe + atributos / propriedades)

Nome sugerido do tag: `**qf-cta-button**` (kebab-case no HTML; classe `QfCtaButton`).


| Atributo / prop | Função                                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | Texto da label (atributo refletido + propriedade `label`). Útil para CTAs estáticos ou fallback.                                                                                                  |
| `i18n-key`      | Se presente e `window.i18n` existir, a label vem de `i18n.t(i18nKey)` e deve atualizar ao trocar idioma (ver abaixo). Precedência: **i18n-key sobre label** quando o catálogo estiver disponível. |
| `scroll-target` | ID da seção (ex.: `contact`) — mesma semântica do atual `data-scroll-target`.                                                                                                                     |
| `type`          | Opcional; default `button`.                                                                                                                                                                       |


O `id` pode ficar no próprio host (`<qf-cta-button id="hero-cta-contact">`) para âncoras/estilo; o scroll pode ser registrado no host ou no inner button (recomendado: lógica no **host** ou no inner button com `event` delegado — o importante é remover o acoplamento `getElementById` fixo do `main.js`).

## i18n após virar componente

Duas linhas de ação compatíveis com as regras do projeto (catálogo em `LOCALES`, sem strings longas soltas):

1. **Evento após `applyDocumentStrings**` — no final de `applyDocumentStrings` em `[js/i18n.js](js/i18n.js)`, disparar algo como `document.dispatchEvent(new CustomEvent("qf:i18n-applied"))` (nome estável, documento). O `QfCtaButton` escuta e, se tiver `i18n-key`, atualiza o texto da label. Impacto: uma linha (ou bloco mínimo) em `i18n.js`.
2. Alternativa sem tocar `i18n.js`: manter um `<span data-i18n>` **como filho projetado** via `<slot>` — exige Shadow DOM + slot; aumenta complexidade de CSS. Por isso a opção (1) + light DOM é mais simples para este repo vanilla.

## Scroll para seção

- Mover a lógica de `initHeroCtaScroll` para dentro do `QfCtaButton` (método `connectedCallback` / listener de `click`): se `scroll-target` estiver definido, mesmo comportamento (`scrollIntoView`, `prefers-reduced-motion`, `history.replaceState`).
- Em `[js/main.js](js/main.js)`: remover `getElementById("hero-cta-contact")` e a função dedicada **ou** reduzi-la a um no-op se não houver outros alvos; qualquer outra instância `<qf-cta-button scroll-target="faq">` passa a funcionar sem código extra.

## Arquivos a alterar / criar

1. **Novo** `[js/qf-cta-button.js](js/qf-cta-button.js)` (ou `js/components/qf-cta-button.js` se preferir pasta; hoje não existe — uma pasta só vale se quiserem mais componentes em seguida): classe `extends HTMLElement`, `static observedAttributes`, `attributeChangedCallback` para `label` / `i18n-key`, renderização idempotente do inner `<button>`, listener de `qf:i18n-applied`, listener de click para scroll.
2. `[index.html](index.html)`: substituir o bloco do botão por `<qf-cta-button …>`; incluir `<script src="js/qf-cta-button.js" defer></script>` **antes** de `main.js` (depois de `i18n.js` para `window.i18n` existir na ordem de execução — na prática com `defer` todos rodam após o parse, na ordem dos scripts).
3. `[js/i18n.js](js/i18n.js)`: disparar o evento ao fim de `applyDocumentStrings`.
4. `[js/main.js](js/main.js)`: remover init específico do hero CTA ou generalizar se ainda for necessário para outros elementos.

## Opcional (não obrigatório na primeira entrega)

- Renomear BEM `button--hero-cta` → `button--pill-cta` (ou similar) em HTML/CSS quando quiserem semântica “seção-agnóstica”; o plano não depende disso para o componente funcionar.

## Testes manuais rápidos

- Hero: clique leva a `#contact` e URL atualiza o hash.
- Troca `pt-BR` / `en` / `es`: label do CTA bate com a chave do catálogo (`ctaAssessment`).
- Segunda seção: segundo `<qf-cta-button scroll-target="faq" i18n-key="…">` ou `label="Texto fixo"` conforme o caso.

