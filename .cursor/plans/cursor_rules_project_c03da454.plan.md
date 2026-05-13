---
name: Cursor rules project
overview: Adicionar regras persistentes do projeto refletindo stack vanilla, Git Conventional Commits com escopo obrigatório, acessibilidade, i18n (pt-BR/en/es), SEO e performance — preferencialmente como regras `.mdc` em `.cursor/rules/`, com alternativa explícita de arquivo raiz `.cursorrules` se quiser um único ficheiro legado.
todos:
  - id: rules-format
    content: "Escolher formato final: só .cursorrules OU .cursor/rules/*.mdc OU ambos (alinhado ao pedido)"
    status: completed
  - id: write-rules
    content: Escrever conteúdo conciso (git+escopo, vanilla, a11y, i18n, SEO, Pages)
    status: completed
  - id: commit-rules
    content: "Commit chore(repo): add Cursor project rules"
    status: completed
isProject: false
---

# Definir regras Cursor (.cursorrules / `.cursor/rules`)

## Contexto da conversa a codificar

- **Stack**: landing estática **HTML + CSS + JS** (sem bundler/framework no escopo atual); **mobile-first**; meta de performance (**poucos requests**, CSS/JS enxutos, `defer` em scripts).
- **Deploy**: **GitHub Pages** (branch `main`, raiz do site).
- **Git**: commits **atômicos**; **[Conventional Commits](https://www.conventionalcommits.org/)** em **inglês**; formato `**type(scope): description**` com **escopo obrigatório** (`feat`, `fix`, `chore`, `docs`, etc.; escopos de exemplo: `landing`, `repo`, `i18n`, `seo`, `a11y`).
- **Acessibilidade**: checklist básico — **teclado**, `**:focus-visible**`, **skip link**, **landmarks** / `aria-labelledby` coerente, **links externos** com `rel="noopener noreferrer"` e indicação de nova aba, `**prefers-reduced-motion**` onde aplicável.
- **i18n**: idiomas **pt-BR (default)**, **en**, **es**; catálogo em `[js/i18n.js](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/js/i18n.js)`; não duplicar strings sem sentido; manter `lang` e cópia alinhados.
- **SEO / SERP**: **canonical** e **hreflang** alinhados às variantes `?lang=`; **Open Graph** + **Twitter** sem `**og:image**` até haver URL absoluta estável; **JSON-LD** discreto (Organization/WebSite); evitar **keyword stuffing** e meta duplicada.

## Formato recomendado pelo Cursor (skill interno)

O fluxo atual do Cursor favorece `**.cursor/rules/*.mdc**` com frontmatter (`description`, `alwaysApply`, `globs`) — ver skill de criação de regras. Benefícios: regras menores, escopo por glob (ex.: `**/index.html`, `js/**/*.js`), limite de ~50 linhas por regra quando possível.

**Proposta de ficheiros** (ajustável na implementação):


| Ficheiro                                                                                                                           | `alwaysApply` / `globs`                        | Conteúdo                                              |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ----------------------------------------------------- |
| `[.cursor/rules/project-core.mdc](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/.cursor/rules/project-core.mdc)`   | `alwaysApply: true`                            | Stack vanilla, GitHub Pages, performance, git/commits |
| `[.cursor/rules/accessibility.mdc](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/.cursor/rules/accessibility.mdc)` | `globs: **/*.{html,css,js}`                    | A11y checklist                                        |
| `[.cursor/rules/i18n-seo.mdc](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/.cursor/rules/i18n-seo.mdc)`           | `globs: **/{index.html,js/i18n.js,js/main.js}` | i18n + SEO                                            |


## Alternativa: `.cursorrules` na raiz

Se quiser **exatamente** um ficheiro `[.cursorrules](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/.cursorrules)` (pedido explícito): consolidar os mesmos tópicos num único texto conciso (bullet points + 1–2 exemplos de mensagem de commit `feat(landing): ...`). **Risco**: ficheiro único pode ficar longo; Cursor pode priorizar `.cursor/rules` dependendo da versão — na implementação, **confirmar na documentação local** ou usar **ambos**: `.cursorrules` como sumário + `.cursor/rules/*.mdc` como detalhe (evitar contradições).

## O que não incluir nas regras

- Conteúdo de planos em `[.cursor/plans/](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/.cursor/plans/)` — não obrigar o agente a editar planos salvo pedido.
- Regras genéricas já cobertas pelas preferências do utilizador (citadas só se acrescentarem valor específico ao repo).

## Commit sugerido

- `chore(repo): add Cursor project rules`

