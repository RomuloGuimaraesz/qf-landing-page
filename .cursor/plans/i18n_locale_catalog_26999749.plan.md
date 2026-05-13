---
name: i18n locale catalog
overview: Estabelecer um arquivo único em JavaScript que centraliza as strings em Português do Brasil (padrão), Inglês e Espanhol, com códigos BCP 47 e constante de idioma padrão, pronto para uso futuro pelo `main.js` ou marcação `data-i18n`.
todos:
  - id: add-i18n-js
    content: Criar js/i18n.js com LOCALES (pt-BR default), en, es, DEFAULT_LOCALE, SUPPORTED_LOCALES e chaves para strings atuais do index.html
    status: completed
  - id: optional-html-script
    content: "Opcional: incluir script i18n.js antes de main.js em index.html sem quebrar ordem de execução"
    status: completed
  - id: commit-i18n
    content: "Commit atômico feat(i18n): add pt-BR, en, and es locale catalog"
    status: completed
isProject: false
---

# Arquivo de idiomas (pt-BR, en, es)

## Decisão: arquivo canônico

**Arquivo:** `[js/i18n.js](/home/user/Documentos/0/2-integrativa/edvaldo/qf-landing-page/js/i18n.js)`

**Por quê (vanilla + GitHub Pages):**

- Um único script carregado junto com o restante evita `fetch` extra e mantém o site rápido.
- Objeto JS é válido sem build step e pode expor constantes (`DEFAULT_LOCALE`, lista de idiomas) para o restante da página.

Alternativa documentada no README (opcional, não obrigatória no primeiro passo): JSON por idioma em `locales/pt-BR.json` etc., útil se no futuro quiser carregar sob demanda — hoje o escopo é **definir um arquivo** que suporte os três idiomas; `**js/i18n.js**` é o contrato principal.

## Convenções


| Código  | Idioma             | Uso                                                                 |
| ------- | ------------------ | ------------------------------------------------------------------- |
| `pt-BR` | Português (Brasil) | **default** — alinhado ao `[index.html](index.html)` `lang="pt-BR"` |
| `en`    | Inglês             |                                                                     |
| `es`    | Espanhol           |                                                                     |


Exportar no escopo global (IIFE + `window.i18n` ou equivalente) para manter o mesmo padrão de `[js/main.js](js/main.js)` sem módulos ES6, **ou** usar `export` apenas se o projeto passar a usar `type="module"` — o plano recomenda **IIFE + objeto no `window**` para consistência com o arquivo atual.

## Estrutura de dados sugerida

Objeto de primeiro nível por locale, chaves internas estáveis em inglês (IDs), valores traduzidos:

```js
// Forma ilustrativa — implementação real no arquivo
var LOCALES = {
  "pt-BR": { metaDescription: "...", navHowItWorks: "...", /* ... */ },
  en: { metaDescription: "...", navHowItWorks: "...", /* ... */ },
  es: { metaDescription: "...", navHowItWorks: "...", /* ... */ }
};
var DEFAULT_LOCALE = "pt-BR";
var SUPPORTED_LOCALES = ["pt-BR", "en", "es"];
```

Preencher as chaves com o texto já presente em `[index.html](index.html)` (skip link, nav, hero, seções, rodapé, rótulos `aria-label` do link Google, etc.) para que **pt-BR** seja fiel ao que está no HTML hoje; **en** e **es** com traduções equivalentes.

Funções mínimas úteis no mesmo arquivo (opcional mas recomendado):

- `getLocale()` — lê `localStorage` ou query `?lang=` com fallback para `DEFAULT_LOCALE`.
- `t(key)` — retorna string para o locale ativo.

**Escopo desta entrega:** criar e preencher `**js/i18n.js**` com catálogo completo dos três idiomas e constantes; **não** é obrigatório neste passo substituir todo o HTML por renderização dinâmica — isso pode ser um commit seguinte `feat(landing): wire i18n strings into DOM`.

## Ordem de carregamento (quando integrar)

```mermaid
flowchart LR
  html[index.html]
  i18n[js/i18n.js]
  main[js/main.js]
  html --> i18n
  i18n --> main
```



Em `[index.html](index.html)`, quando for integrar: `<script src="js/i18n.js"></script>` antes de `main.js` (sem `defer` no primeiro script **ou** ambos `defer` na ordem correta — `defer` mantém a ordem de execução).

## Commit sugerido (Conventional Commits com escopo)

- `feat(i18n): add pt-BR, en, and es locale catalog`

