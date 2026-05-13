---
name: testimonials desktop figma
overview: "Ajustar a tipografia e o espaçamento da secção `#testimonials` no breakpoint desktop (`min-width: 64rem`) para alinhar com o frame Figma `7457:374`, mantendo intacta a grelha de 3 colunas de cartões já implementada."
todos:
  - id: css-eyebrow
    content: Adicionar overrides desktop para .testimonials__eyebrow e .testimonials__eyebrow-line (peso 600, display inline) em css/styles.css
    status: completed
  - id: css-title
    content: Aumentar título desktop para 4rem, max-width ~45rem, line-height ~1.15, text-shadow conforme Figma; tornar .testimonials__title-line inline
    status: completed
  - id: css-spacing
    content: "Afinar espaçamentos: gap/margin-bottom no .testimonials__intro e align-self/margin-top no .testimonials__back-to-top desktop"
    status: completed
  - id: qa-visual
    content: "Verificar visualmente em pt-BR/en/es se as quebras do título ficam coerentes; afinar max-width ou aplicar text-wrap: balance se necessário"
    status: completed
isProject: false
---

## Contexto

- Referência: [Figma — node `7457:374](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7457-374)` (frame *quantica-funcional-landing-page-above-the-fold-desktop-testimonials*, fundo `#74b6f2`).
- Markup já existe em `[index.html](index.html#L467-L740)`: eyebrow com duas `span.testimonials__eyebrow-line`, título `h2.testimonials__title` com quatro `span.testimonials__title-line`, link `a.testimonials__view-all`, 5 cartões `.testimonials__slide`, dots e Topo. Não há mudanças de HTML.
- O bloco desktop atual vive em `[css/styles.css](css/styles.css#L1378-L1424)`, dentro do `@media (min-width: 64rem)` que começa em [linha 1294](css/styles.css#L1294).
- Pilar fixo "Fale com o terapeuta" já é provido globalmente por `#how-it-works-chat-tab` — **não duplicar** o chat-bubble do mockup nesta secção.

## Diferenças visuais a corrigir no desktop

- **Eyebrow** ("O que os clientes dizem sobre o nosso trabalho"): Figma mostra **uma linha**, Inter SemiBold 20px. Hoje desktop herda do mobile e mantém duas linhas (`display: block`).
- **Título** ("Atendimento humanizado / e Compromisso com / Resultados"): Figma é **64px** em ~3 linhas; hoje está em [3rem (48px) e 4 linhas](css/styles.css#L1388-L1396) porque herda o `display: block` por span.
- **"Ver todos"**: posição/alinhamento já corretos via `.testimonials__intro { align-items: flex-end }` ([linha 763](css/styles.css#L763-L769)); só vamos confirmar o gap até aos cartões.
- **Topo**: o Figma posiciona em baixo à esquerda. O markup já é `inline-flex`, naturalmente alinhado à esquerda. Manter; só verificar `margin-top` no breakpoint.

## Alterações propostas em `[css/styles.css](css/styles.css)`, dentro do bloco `@media (min-width: 64rem)` (~L1378–L1424)

- **Eyebrow desktop** (novo): forçar linha única e ajustar peso para Inter SemiBold.

```css
.section--testimonials .testimonials__eyebrow {
  margin-bottom: 1.25rem;
  font-weight: 600;
}

.section--testimonials .testimonials__eyebrow-line {
  display: inline;
}
```

- **Título desktop**: aumentar para 64px e permitir flow inline com `max-width` que aproxime as quebras do Figma (`Atendimento humanizado` / `e Compromisso com` / `Resultados`). O `max-width` é uma heurística testada visualmente; ajuste fino com `text-wrap: balance` se a quebra ficar instável.

```css
.section--testimonials .testimonials__title {
  max-width: 45rem;
  font-size: 4rem;
  line-height: 1.15;
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.section--testimonials .testimonials__title-line {
  display: inline;
}
```

- **Intro**: garantir folga entre título e "Ver todos" e entre "Ver todos" e cartões, próximo ao Figma (~36–40px do título ao "Ver todos" e ~24px ao topo dos cartões).

```css
.section--testimonials .testimonials__intro {
  gap: 1rem;
  margin-bottom: 1.5rem;
}
```

- **Topo**: deixar com largura natural e à esquerda (já é assim por padrão; só reforçar `align-self` para evitar interferência futura). Sem alterar dimensões do botão (`how-it-works__back-to-top` continua igual).

```css
.section--testimonials .testimonials__back-to-top {
  align-self: flex-start;
  margin-top: 2.5rem;
}
```

## O que NÃO muda

- HTML de `[index.html](index.html)` — nada na secção.
- `[js/i18n.js](js/i18n.js)` — chaves atuais preservadas; a string `testimonialsTitleLine3` é "compromisso com" (minúsculo) enquanto o Figma desktop usa "Compromisso com" (maiúsculo). **Decisão:** manter a string atual para coerência com mobile/en/es; se quiser igualar o Figma exatamente, é uma mudança trivial de uma letra em pt-BR — diga se prefere essa via.
- `[js/main.js](js/main.js)` — o carrossel já é desativado no desktop por CSS (`scroll-snap-type: none`, grid).
- Estrutura da grelha (`.testimonials__track` em grid 3×2 e `.testimonials__dots: display: none`) — mantida conforme pedido.

## Riscos / notas

- O `max-width: 45rem` no título é uma aproximação para reproduzir a quebra 3-linhas do Figma com a fonte do sistema. Em `en`/`es` o texto difere em comprimento e pode quebrar em 2 ou 4 linhas; nesse caso afinar `max-width` ou usar `text-wrap: balance`.
- Se preferir um match pixel-perfect das quebras independentemente do idioma, refatorar o título para uma única chave i18n com `<br>` controlados via CSS por breakpoint — é mais código e mais I/O em i18n; só vale a pena se isto for crítico.

## Commit sugerido

- `feat(testimonials): refine desktop typography per Figma 7457:374`

