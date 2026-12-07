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
