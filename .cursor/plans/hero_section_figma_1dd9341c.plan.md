---
name: Hero section Figma
overview: Implementar o frame `hero-section` do Figma como primeira dobra em HTML/CSS/JS vanilla, respeitando as anotações de CSS (máscara radial, tipografia do headline, CTA, header com blur), persistindo i18n (pt-BR/en/es), acessibilidade e referências a ícones/imagens já versionados em `assets/`.
todos:
  - id: assets-hero
    content: Referenciar no HTML/CSS os ícones e imagens já disponíveis em assets/ (sem depender de URLs temporárias do MCP)
    status: completed
  - id: html-hero-header
    content: "Reestruturar index.html: header fixo (blur+logo+menu), section.hero em camadas, h1 fragmentado, chip Google, CTA com ícone"
    status: completed
  - id: css-hero
    content: "Implementar styles.css: radial-gradient máscara, fundo rotacionado, tipografia anotada, CTA, chip, breakpoints mobile-first"
    status: completed
  - id: i18n-fragments
    content: Estender js/i18n.js com chaves por fragmento do headline + rótulos Google em pt-BR/en/es
    status: completed
  - id: js-menu
    content: Adicionar toggle do menu em js/main.js (aria-expanded, Escape, foco)
    status: completed
  - id: qa-a11y
    content: Verificar teclado, skip link, lang, e regressões de navegação interna
    status: completed
isProject: false
---

# Plano: Hero section (above the fold) alinhada ao Figma

## Referência de design

- Arquivo: [Figma — Untitled](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7428-238) — o node `7428:238` é o artboard; o alvo é o filho `**hero-section**` (`7428:240`, 402×724 no mobile de referência).
- **Anotações (obrigatórias na implementação):**
  - **Máscara** sobre a imagem: `background: radial-gradient(44.13% 22.11% at 87.56% 31.63%, rgba(255, 255, 255, 0.00) 0%, rgba(0, 0, 0, 0.50) 91.98%);` com área equivalente ao hero (altura mínima da dobra, largura 100%).
  - **Palavras especiais** (no PT do frame: *Descubra*, *Saúde*, *Comportamento*): `#459EED`, `text-shadow: 0 4px 48px #0D4373`, Inter **600**, `32px`, `line-height: 25px`.
  - **Restante do headline**: `#FFF`, `text-shadow: 0 2px 4px rgba(0, 0, 0, 0.50)`, Inter **500**, `32px`, `line-height: 25px`.
  - **CTA**: `border-radius: 64px`, `border: 1px solid rgba(255, 255, 255, 0.20)`, `background: linear-gradient(92deg, #459EED 0%, #0D4F8A 100%)`, `box-shadow: 0 4px 40px -8px #459EED`, dimensões de referência **338×64** (no CSS usar `max-width` + `width: 100%` com padding lateral do container para não quebrar viewports &lt; 402px).
  - **Header** do frame: `background: rgba(17, 17, 17, 0.20)`, `backdrop-filter: blur(12px)`, padding **24px 32px 20px**, layout em linha com logo à esquerda e controle de navegação à direita (gap grande no layout fixo do Figma; em CSS usar `justify-content: space-between`).

## Estado atual do repositório

- [index.html](index.html): `site-header` com nav em lista + `section.hero` simples (fundo claro, `h1` único, link Google textual, botão primário).
- [css/styles.css](css/styles.css): tokens genéricos (`--color-accent` ≠ azul do Figma `#459EED`), estilos de `.hero` e `.button--primary` antigos.
- [js/i18n.js](js/i18n.js): `heroTitle` é **uma string**; não há suporte a HTML no catálogo.
- [js/main.js](js/main.js): só i18n/locale; **sem** menu mobile.

## Decisões de arquitetura

### 1. Barra superior (header) e navegação

O frame coloca **logo + menu (ícone)** dentro do hero, com blur — não a lista horizontal atual. Para manter as mesmas âncoras (#how-it-works, #testimonials, etc.) e [i18n-seo](.cursor/rules/i18n-seo.mdc):

- **Substituir** o bloco atual `<header class="site-header">…</header>` por um **header único** alinhado ao Figma: logo e ícone de menu a partir de `assets/images/` e `assets/icons/` (ver inventário na secção 8), `aria-label`/`aria-expanded` e painel (drawer ou `nav` deslocado) com os mesmos links que existem hoje.
- **Posicionamento**: `position: fixed; top: 0; inset-inline: 0; z-index` alto, para o fundo do hero subir até sob o header (como no design) e a navegação **não sumir** ao rolar a página (evita regressão de UX frente ao header sticky atual).
- Compensar altura fixa do header com `**padding-top**` no conteúdo do hero (≈ 88px conforme frame) para o headline não ficar sob o header.

### 2. Marcação semântica e SEO

- Manter **um único `h1**` visível com o significado completo do título por idioma.
- Estrutura sugerida: `h1` com vários `span` (ou `span` + `br` controlado por CSS) para estilos “accent” vs “default”, cada fragmento com `data-i18n` próprio — necessário porque **en/es** não reproduzem as mesmas quebras de linha do PT nem as mesmas palavras em destaque com a mesma gramática.
- Adicionar chaves granulares no catálogo (ex.: linhas ou micro-frases) para pt-BR, en e es, todas preenchendo o mesmo `h1` (evita texto duplicado escondido).

### 3. Fundo, máscara e imagem do olho

- Camadas (de baixo para cima): wrapper **overflow hidden** → imagem de fundo com **transform** (`rotate(-45deg)` e escala) para aproximar o [layout do Figma](https://www.figma.com/design/YYi7erNfKFEGI7jPCSJuXR/Untitled?node-id=7428-238) → camada **máscara** com o `radial-gradient` das anotações → conteúdo.
- Imagem do olho: tratar como decorativa (`alt=""`, `aria-hidden="true"` se for redundante ao leitor de tela com `h1` explícito).

### 4. Prova social (“Google” + estrelas)

- Substituir o link textual atual por um **chip** (pill ~40px altura no frame): estrelas (ficheiro em `assets/images/` quando existir), texto “Google” traduzível (nova chave ou reutilizar parte do copy), ícone de seta em `assets/icons/`; manter `target="_blank"`, `rel="noopener noreferrer"` e `aria-label` existente via `data-i18n-aria-label` (ajustar chaves se o rótulo mudar para “Avaliações Google”).

### 5. CTA

- `a` ou `button` estilizado como no Figma (gradiente, borda, sombra, canto totalmente pill); ícone à direita (asset ou pseudo-elemento se for simples).
- Manter destino `#contact` e chave `ctaAssessment` para o texto.

### 6. Tipografia (Inter)

- As anotações pedem **Inter** 500/600. Incluir carregamento mínimo (ex.: Google Fonts com `wght@500;600`, `display=swap`, **apenas** se aceitável frente à regra de performance do projeto; alternativa: `font-family: Inter, system-ui, …` e self-host de dois pesos depois).

### 7. Tokens e CSS

- Introduzir variáveis no `:root` para o hero (ex.: `--hero-blue: #459EED`, `--hero-blue-dark: #0D4F8A`, `--hero-shadow-blue: #0D4373`, overlays do header) sem obrigar o restante do site a migrar tudo de uma vez.
- Reescrever blocos `.hero`, `.hero__inner`, headline, `.button--primary` **apenas onde** conflitarem com o novo hero; manter utilitários globais (`.container`, foco, etc.).
- **Mobile-first**: base igual ao frame (~padding 32px); breakpoint `min-width` para tipografia fluida e largura máxima do CTA.
- `**prefers-reduced-motion**`: reduzir/remover animações se houver; evitar motion na rotação de fundo se não for essencial (pode manter estático).

### 8. Assets (ícones e imagens em `assets/`)

- **Regra do plano:** ícones e imagens usados na hero e no header vêm da pasta `**assets/**` do repositório (caminhos relativos estáveis para GitHub Pages), **não** de URLs temporárias do MCP.
- **Inventário atual no repo** (ajustar nomes no HTML se novos ficheiros forem adicionados ao mesmo layout):
  - `[assets/images/qf-logo.svg](assets/images/qf-logo.svg)` — logo
  - `[assets/icons/hamburguer-menu-icon.svg](assets/icons/hamburguer-menu-icon.svg)` — menu
  - `[assets/icons/right-chevron-icon.svg](assets/icons/right-chevron-icon.svg)` — seta (ex.: chip Google / CTA)
  - `[assets/icons/Vector.svg](assets/icons/Vector.svg)` — uso conforme desenho (ex.: elemento decorativo do chip se aplicável)
- Raster extra do Figma (ex.: foto do olho, sprite de estrelas), se ainda não existir em `assets/images/`, deve ser **adicionado** sob `assets/images/` e referenciado localmente — continuar a evitar dependência de `figma.com/api/mcp/asset/...` em produção.

### 9. JavaScript

- Em [js/main.js](js/main.js): toggle do menu (abrir/fechar), `aria-expanded`, foco no primeiro link ao abrir, **Escape** fecha, clique fora opcional, e sincronizar com `prefers-reduced-motion` se houver transição.
- Sem dependências; pequeno módulo IIFE consistente com o arquivo atual.

### 10. Arquivos a alterar / criar


| Área                                                | Arquivos                          |
| --------------------------------------------------- | --------------------------------- |
| Estrutura + header + hero                           | [index.html](index.html)          |
| Estilos hero, header fixo, menu, CTA                | [css/styles.css](css/styles.css)  |
| Chaves i18n headline + “Google” label se necessário | [js/i18n.js](js/i18n.js)          |
| Menu mobile                                         | [js/main.js](js/main.js)          |
| Binários / mídia                                    | `assets/images/`, `assets/icons/` |


## Ordem de implementação sugerida

1. Confirmar caminhos em `assets/` (e acrescentar em `assets/images/` qualquer raster que falte, ex.: fundo do olho / estrelas).
2. Reestruturar `index.html`: header fixo estilo Figma + `section.hero` com camadas de fundo/máscra/conteúdo; `h1` fragmentado + prova social + CTA.
3. CSS: layout, tipografia anotada, CTA, chip, responsividade.
4. i18n: novas chaves para fragmentos do `h1` em três idiomas (manter `metaTitle`/`metaDescription` coerentes com o novo significado visível).
5. `main.js`: comportamento do menu e acessibilidade.
6. Verificação manual: teclado, foco visível, contraste aproximado, rolagem, troca de idioma.

## Riscos / atenção

- **Traduções**: headline em blocos exige tradução cuidadosa em en/es (destaques e ordem); revisar com falante nativo se possível.
- **Lighthouse / a11y**: `backdrop-filter` pode afetar contrasto em alguns SO — testar; garantir que o drawer do menu tenha fundo sólido e foco visível.
- Não adicionar `og:image` até URL absoluta estável (regra do projeto).

