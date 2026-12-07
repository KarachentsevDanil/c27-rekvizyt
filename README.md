# rekvizyt — навчальний репозиторій кейса C27

«Реквізит» — вигаданий open-source npm-пакет вигаданої компанії «Платіжник»: валідація IBAN, ЄДРПОУ і РНОКПП. Репозиторій відтворює кейс C27 (M3T3, task-1): код бібліотеки, налаштування мейнтейнерів (`.claude/settings.json`, `.mcp.json`, `scripts/docs-mcp.mjs`), CI і release.

## Гілки

| Гілка | Що в ній |
| --- | --- |
| `main` | Стан кейса: AI-рев'ю ще немає. Від цього стану розв'язується task-1 |
| `reference` | Еталонне рішення task-1: `.github/workflows/ai-review.yml`. Спершу розв'яжи задачу сам |

## Перевірка змін

```bash
corepack enable
pnpm install
pnpm lint && pnpm typecheck && pnpm test
```

## Відмінності від кейса

- Секрету `NPM_TOKEN` і environment `npm-publish` тут немає. `release.yml` запускається лише на тег `v*`.

## Як перевірити еталон

Еталон рев'юїть PR із форків, тож для перевірки потрібні два облікові записи GitHub, наприклад твій і безкоштовна організація.

1. Зроби форк цього репозиторію (позначку «Copy the `main` branch only» зніми) і зроби в ньому `reference` гілкою за замовчуванням: `pull_request_target` бере workflow саме звідти.
2. Додай секрет `ANTHROPIC_API_KEY` і створи мітку `ai-review`.
3. У публічному репозиторії GitHub за замовчуванням блокує `pull_request_target`. Створи політику: Settings → Actions → Policies → New policy, Active, ціль — шлях `.github/workflows/ai-review.yml` (критерій «All workflows» прибери), Restrict events → лише `pull_request_target`.
4. З другого облікового запису зроби форк свого форку, зміни щось у `src/` і відкрий PR у свій форк.
5. Постав на PR мітку `ai-review`. Рев'ю запуститься, а коментар опублікує окремий job.

`allow_fork_prs: "true"` у workflow обов'язковий: без нього дія пропускає PR із форків, лишає крок зеленим і повертає порожній результат.
