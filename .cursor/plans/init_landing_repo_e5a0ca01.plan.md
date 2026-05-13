---
name: Init landing repo
overview: Inicializar o repositório com um esqueleto estático mobile-first (HTML/CSS/JS), preparado para GitHub Pages e para um primeiro commit atômico em Conventional Commits com escopo obrigatório (inglês).
todos:
  - id: scaffold-files
    content: Criar index.html, css/styles.css, js/main.js com shell mobile-first e semântico
    status: completed
  - id: meta-repo
    content: Adicionar .gitignore enxuto e README.md com Pages + como rodar local
    status: completed
  - id: initial-commit
    content: git add arquivos novos + commit type(scope) em inglês, ex. chore(repo) ou feat(landing) (init atômico)
    status: completed
isProject: false
---

# Inicialização do repositório (landing mobile-first + GitHub Pages)

## Contexto

O workspace está vazio além do Git (`[qf-landing-page](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page)` — sem `index.html` ainda). O objetivo é um **primeiro commit único** que **inicialize o repositório** com uma base mínima, performática e alinhada a boas práticas.

## Estrutura de arquivos proposta


| Caminho                            | Função                                                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `[index.html](index.html)`         | Entrada única; viewport, meta description básica, preconnect apenas se houver recursos externos (inicialmente pode não haver nenhum) |
| `[css/styles.css](css/styles.css)` | Estilos mobile-first (`min-width` breakpoints), variáveis CSS para cores/espaçamentos                                                |
| `[js/main.js](js/main.js)`         | Mínimo ou vazio com `defer` no HTML; pronto para interações sem bloquear parse                                                       |
| `[.gitignore](.gitignore)`         | Entradas comuns (ex.: `.DS_Store`, `.env`, pastas de IDE) — lista curta                                                              |
| `[README.md](README.md)`           | Opcional mas recomendado para GitHub: stack, como servir localmente, link para GitHub Pages após ativar                              |


Nada de bundlers, frameworks ou dependências npm no primeiro passo — isso mantém o payload pequeno e o deploy trivial no Pages.

## GitHub Pages

- Publicar a partir da branch **main**, pasta **root** (onde ficará `index.html`), nas configurações do repositório em GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**.
- URL típica: `https://<user>.github.io/qf-landing-page/` (ajusta conforme user/org e nome do repo).

## Performance (< 300 ms como meta)

O número absoluto depende de rede, TTFB do GitHub e Lighthouse “throttling”; a base do projeto favorece a meta assim:

- **Poucos requests**: 1 HTML + 1 CSS + 1 JS pequeno (ou CSS/JS ainda menores se, num commit futuro, inlinhar critical CSS).
- **Sem bloqueio desnecessário**: `<link rel="stylesheet" href="...">` no `<head>`; `<script src="..." defer></script>` antes de `</body>`.
- **Sem fontes web pesadas** no scaffold; se adicionar depois, usar `font-display: swap` e subconjuntos.
- **Imagens** (quando existirem): formatos modernos, dimensões explícitas, `loading="lazy"` abaixo da dobra.

Validação contínua: Lighthouse / WebPageTest após conteúdo real e imagens.

## Git: Conventional Commits (inglês), escopo obrigatório e atomicidade

Formato **sempre** `type(scope): description` — inclusive no primeiro commit. O escopo deve ser curto e estável (área do repo ou do produto).

- **Tipos comuns**: `feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `style`, `test`, `ci`, etc. (alinhado ao [Conventional Commits](https://www.conventionalcommits.org/)).
- **Escopos sugeridos neste projeto** (ajuste conforme necessidade): `landing` (UI/conteúdo da página), `repo` (bootstrap, `.gitignore`, estrutura base), `docs` (README), `assets` (imagens/fonts), `ci` (automação).

**Primeiro commit** (único para esta inicialização), exemplos com escopo:

- `chore(repo): initialize repository with static landing scaffold` — ênfase em bootstrap do repositório.
- `feat(landing): add mobile-first landing page scaffold` — ênfase na primeira entrega da landing.

Commits seguintes: um propósito por commit; escolher o `type` e o `scope` que melhor descrevem a alteração; corpo opcional quando fizer sentido.

- **Não** misturar no mesmo commit: reformatação em massa + nova feature + correção não relacionada.

## Ordem de implementação (após você aprovar o plano)

1. Criar `index.html`, `css/styles.css`, `js/main.js`, `.gitignore` e `README.md` com conteúdo mínimo e placeholders de seção (hero, etc.) para a landing.
2. Garantir markup semântico (`header`, `main`, `section`, `footer`) e CSS mobile-first.
3. `git add` apenas esses arquivos e um único commit no formato `type(scope): ...` (mensagem escolhida entre os exemplos acima ou equivalente com escopo).

## Diagrama do fluxo de deploy (referência)

```mermaid
flowchart LR
  main[main_branch]
  ghPages[GitHub_Pages]
  user[Visitors]
  main --> ghPages
  ghPages --> user
```



Nenhuma alteração em hooks do Git é obrigatória no início; opcionalmente, mais tarde, pode-se adicionar validação de formato de commit (ex.: commitlint) em CI — fora do escopo do primeiro commit.