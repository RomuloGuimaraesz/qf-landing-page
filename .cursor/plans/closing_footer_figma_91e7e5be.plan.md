---
name: Closing footer Figma
overview: "Substituir a secção `#contact` minimalista e o rodapé simples por um bloco final alinhado ao frame Figma **Quantica Funcional - Mobile** (`7460:496`): gradiente azul, CTA com título de íris, navegação interna, cartão de vidro com marca e redes, links legais, copyright em várias linhas, “Topo” no fluxo e manutenção do destino `#contact` para o CTA do herói e do tab de chat."
todos:
  - id: html-footer-contact
    content: Mover id="contact" para o novo footer em index.html; remover section contact; montar nav, cartão, legal, copyright, Topo; opcional mailto no cartão
    status: completed
  - id: css-closing-footer
    content: Adicionar estilos .site-footer--closing (gradiente, título, CTA, cartão vidro, legal, Topo, espaçamento e min-width desktop)
    status: completed
  - id: i18n-closing
    content: Adicionar chaves pt-BR/en/es (título íris, cartão, redes, legal, nav aria, mailto href); corrigir acentuação Política
    status: completed
  - id: assets-social
    content: Adicionar ícones Instagram/TikTok locais a partir do export Figma ou SVG equivalente
    status: completed
  - id: dedupe-faq-topo
    content: Remover link Topo duplicado do final da secção FAQ em index.html
    status: completed
  - id: chat-bottom-align
    content: Rever .how-it-works__chat-tab bottom 64px vs design e safe-area do novo footer
    status: completed
isProject: false
---

# Secção final + rodapé (Figma `7460:496`)

## O que o desenho pede

O node [Figma `7460:496](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7460-496)` é o frame **Quantica Funcional - Mobile** (~402px de conteúdo): fundo em gradiente (`#74b6f2` → `#0b4374`, alinhado aos tokens já usados noutras secções), título em quatro linhas (**“Sua íris tem uma história, descubra o que ela revela”**), `<qf-cta-button>` igual ao herói (já existe em `[js/qf-cta-button.js](js/qf-cta-button.js)` + `[.button--hero-cta](css/styles.css)`), lista de âncoras (**Como Funciona**, **Depoimentos**, **FAQ**), cartão com blur/borda (logo + “Quântica Funcional” + texto de integrativas + aviso médico + ícones sociais), **Política de Privacidade** / **Termos de Uso** sublinhados, bloco de copyright (©, ano, nome, “Todos os direitos reservados”), botão **Topo** (pílula com borda branca) e anotação de produto no chat: **tab “Fale com o terapeuta” a ~64px do fundo da viewport no mobile**.

Não há frame desktop irmão neste node; o layout desktop pode seguir o mesmo padrão do site (`min-width: 64rem`, `max-width` do conteúdo, espaçamento horizontal como nas outras secções).

## Estado actual da base

- Secção de contacto: `[index.html](index.html)` ~971–986 — `#contact` com copy genérica e `mailto:hello@example.com`.
- Rodapé: `[index.html](index.html)` ~989–995 — `[site-footer](css/styles.css)` minimal (borda superior + uma linha).
- CTA global e chat já apontam para `#contact` (`[qf-cta-button` `scroll-target="contact"](index.html)`, `[hero__chat-bubble` / `how-it-works__chat-tab](index.html)` `href="#contact"`).
- `[js/main.js](js/main.js)` — `initHowItWorksChatPin()` mantém o tab móvel após sair do herói.

## Abordagem recomendada

1. **Um único bloco final (landmark `footer`)**
  Expandir o `[<footer class="site-footer">](index.html)` para conter todo o conteúdo do Figma (gradiente, CTA, `nav`, cartão, legal, copyright, “Topo”). Atribuir `**id="contact"` ao `<footer>**` (ou a um wrapper interno estável) para **não quebrar** `scroll-target="contact"` nem os links `#contact`. Remover a secção `<section id="contact" …>` de dentro de `<main>`.
2. **Markup semântico e a11y**
  - Título final: `<h2 id="…">` com linhas/espans e `data-i18n` (espelhar o padrão do herói).  
  - Navegação secundária: `<nav aria-labelledby="…">` com links para `#how-it-works`, `#testimonials`, `#faq`. Reutilizar chaves existentes onde fizer sentido: `[sectionHowItWorks](js/i18n.js)`, `[sectionTestimonials](js/i18n.js)` / `navTestimonials`, `[sectionFaq](js/i18n.js)`.  
  - CTA: segundo `<qf-cta-button scroll-target="contact" i18n-key="ctaAssessment">` (o scroll centra o próprio rodapé — aceitável) ou, se preferirem scroll suave só até ao título, um `id` interno e `scroll-target` apontando para esse id (opcional).  
  - Cartão: região com título implícito ou `aria-label` traduzido para o bloco da marca.  
  - Links legais: `target`/`rel` se forem externos; se ainda não existirem URLs finais, usar `data-i18n-href` (como `[googleReviewsUrl](js/i18n.js)`) com `#` ou URLs placeholder por locale, e copy corrigida (**Política** com acento em pt-BR).  
  - Social: links com `rel="noopener noreferrer"`, `aria-label` por rede, ícones decorativos `alt=""`.
3. **Contacto por e-mail**
  O Figma não mostra o mailto; para não regredir funcionalidade, incluir **uma linha ou botão “Enviar e-mail”** no cartão ou abaixo dos links legais, reutilizando `[contactEmail](js/i18n.js)` e movendo o `mailto:` para chave i18n (`contactMailtoHref`) em **pt-BR / en / es** (substituir `hello@example.com` quando tiverem o endereço real).
4. **CSS** (`[css/styles.css](css/styles.css)`)
  - Novo modificador (ex.: `.site-footer--closing` ou BEM `.closing-footer`) com gradiente, tipografia Inter 32/45 no título, espaçamentos próximos do frame (~32px laterais no mobile), cartão com `border-radius: 2.75rem`, `backdrop-filter`, gradiente de borda/fundo alinhado a `[.section--testimonials](css/styles.css)` / how-it-works.  
  - Fila inferior: “Topo” com o mesmo ícone SVG que `[.how-it-works__back-to-top](css/styles.css)`, estilizado como no Figma (pílula ~128×64, borda branca); **no fluxo** (não `position: fixed`), `href="#main"`.  
  - Ajustar `[site-footer](css/styles.css)` base (remover `border-top` neste modo ou substituir por contraste no gradiente).  
  - Garantir `padding-bottom` suficiente no rodapé para o tab fixo não tapar texto em ecrãs curtos.  
  - `prefers-reduced-motion`: manter consistência com o resto do site.
5. **Tab “Fale com o terapeuta”**
  O markup pode permanecer onde está; alinhar **mobile** `bottom` a **64px** (Figma annotation) em `[.how-it-works__chat-tab](css/styles.css)` (hoje `4rem` — equivalente; confirmar visualmente). Não duplicar um segundo tab no HTML do rodapé.
6. **“Topo” duplicado**
  O FAQ termina com um [link “Topo”](index.html) (~921–946). Com o Figma a colocar “Topo” no rodapé, **remover o do `#faq**` evita dois controlos seguidos; manter os “Topo” das secções anteriores (HIW / depoimentos) só se quiserem manter o comportamento actual dessas secções — recomendação: **remover só o do FAQ**.
7. **i18n** (`[js/i18n.js](js/i18n.js)`)
  Novas chaves para: título em 4 linhas (ou linhas reutilizáveis), texto do cartão (tagline + aviso médico), labels de redes, links legais, `aria-label` do `nav`, eventual `aria-label` do cartão; **en** e **es** em paralelo.  
   Copyright: o Figma separa linhas — ou vários elementos com `data-i18n` ou estender a lógica de `footerCopyright` / `{{year}}` só onde fizer falta.
8. **Assets**
  - Logo: preferir `[assets/images/qf-logo.svg](assets/images/qf-logo.svg)` no cartão (44px).  
  - Instagram / TikTok: exportar ícones do payload Figma (URLs MCP expiram) para `assets/icons/` ou SVGs mínimos equivalentes, e referenciar ficheiros locais (GitHub Pages).
9. **Validação manual**
  Teclado (`:focus-visible`), saltos de âncora, troca de idioma (`qf:i18n-applied` no CTA), viewport estreita e `64rem+`, e `prefers-reduced-motion`.

```mermaid
flowchart LR
  heroCta["qf-cta-button scroll-target=contact"]
  chatTab["Chat tab href=#contact"]
  footerBlock["footer#contact closing block"]
  heroCta --> footerBlock
  chatTab --> footerBlock
```



## Ficheiros a tocar


| Ficheiro                           | Alteração                                                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `[index.html](index.html)`         | Remover `<section id="contact">`; reestruturar `<footer>` com conteúdo Figma; remover “Topo” interno do FAQ se acordado. |
| `[css/styles.css](css/styles.css)` | Estilos do rodapé final + ajustes de tab/chat se necessário.                                                             |
| `[js/i18n.js](js/i18n.js)`         | Novas strings + hrefs legais/mailto por locale.                                                                          |
| `assets/icons/` (novos)            | Ícones sociais (e opcionalmente refinamentos).                                                                           |


Não é obrigatório alterar `[js/main.js](js/main.js)` nem `[qf-cta-button.js](js/qf-cta-button.js)` desde que `id="contact"` permaneça resolvível.

## Risco / decisão do produto

- **URLs legais e e-mail real**: confirmar valores finais para `data-i18n-href` (ou páginas estáticas futuras).  
- **Desktop**: só há referência mobile explícita neste node; layout alargado será extrapolação responsável até haver frame desktop no Figma.

