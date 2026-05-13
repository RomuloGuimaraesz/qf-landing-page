---
name: Accessibility compliance basic
overview: "Aplicar um checklist básico de acessibilidade na landing: navegação por teclado, foco visível, landmarks e rotulagem/atributos corretos em links e seções, mantendo vanilla e performance."
todos:
  - id: html-a11y
    content: Corrigir meta description, aria-labelledby e link externo; adicionar skip link em index.html
    status: completed
  - id: css-a11y
    content: Adicionar foco visível, estilo do skip link e prefers-reduced-motion em styles.css
    status: completed
  - id: verify-a11y
    content: Validar checklist básico (tab order, foco, skip link, link externo) e preparar commit fix(a11y)
    status: completed
isProject: false
---

# Acessibilidade (checklist básico) para a landing

## Objetivo

Melhorar a landing para **uso por teclado**, **leitores de tela**, e **conforto de movimento/foco**, sem adicionar dependências (vanilla HTML/CSS/JS) e preservando performance.

## Principais gaps encontrados

- `[/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/index.html](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/index.html)`
  - Meta tag está incorreta: usa `name="Quântica Funcional"` em vez de `name="description"`.
  - Seção `#how-it-works` usa `aria-labelledby="features-title"`, mas o `h2` tem `id="how-it-works-title"` (referência quebrada).
  - Link externo “Ver avaliações Google” abre nova aba (`target="_blank"`) sem `rel="noopener noreferrer"` e sem aviso acessível.
  - Falta um **skip link** (“Pular para o conteúdo”) para navegação por teclado.
- `[/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/css/styles.css](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/css/styles.css)`
  - Não há estilo explícito de **foco visível** (`:focus-visible`) para links/botões.
  - `html { scroll-behavior: smooth; }` pode prejudicar usuários sensíveis a movimento; deve respeitar `prefers-reduced-motion`.

## Mudanças propostas (sem alterar arquitetura)

### HTML (`index.html`)

- Adicionar **skip link** no início do `<body>` apontando para `#main`.
- Corrigir meta description:
  - Substituir o bloco atual por `<meta name="description" content="..." />`.
- Corrigir `aria-labelledby` em `#how-it-works` para apontar para `how-it-works-title`.
- Link externo do Google:
  - Adicionar `rel="noopener noreferrer"`.
  - Adicionar texto/rotulagem para indicar **abre em nova aba** (ex.: texto visual pequeno ou `aria-label` + ícone/visually-hidden) mantendo simplicidade.

### CSS (`styles.css`)

- Implementar foco visível consistente:
  - `:focus-visible` com outline de alto contraste para `a`, `.button`, e elementos focáveis do menu.
- Estilo do skip link:
  - Visível ao focar (ex.: posicionado fora da tela e aparece ao `:focus-visible`).
- Respeitar redução de movimento:
  - Em `@media (prefers-reduced-motion: reduce)`, desabilitar `scroll-behavior: smooth` e transições relevantes.

### JS (`main.js`)

- Nenhuma mudança necessária para acessibilidade básica (mantém só o ano). Se adicionarmos texto “abre em nova aba” via HTML, JS continua inalterado.

## Critérios de aceite (checklist rápido)

- Dá para navegar a página inteira apenas com **Tab/Shift+Tab**.
- Sempre há **foco visível** em links e botões.
- O primeiro Tab mostra “Pular para o conteúdo” e ele leva ao conteúdo principal.
- `aria-labelledby` das seções referencia IDs existentes.
- Link externo que abre nova aba inclui `rel="noopener noreferrer"` e indica “abre em nova aba” de forma acessível.
- Com `prefers-reduced-motion`, a página não força smooth scroll.

## Arquivos a alterar

- `[/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/index.html](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/index.html)`
- `[/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/css/styles.css](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/css/styles.css)`

## Commit (Conventional Commits com escopo obrigatório)

- Sugestão: `fix(a11y): improve keyboard navigation and screen reader labeling`

