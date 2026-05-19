# @theyahia/tilda-mcp

> 📦 Part of **[WWmcp — Emerging Markets MCP](https://github.com/theYahia/WWmcp)** — 114 MCP servers for non-Western APIs (Brazil/MENA/Gulf/SE Asia/Africa/CIS).

MCP-сервер для Tilda API — проекты, страницы, экспорт. **5 инструментов.** Stdio + HTTP.

[![npm](https://img.shields.io/npm/v/@theyahia/tilda-mcp)](https://www.npmjs.com/package/@theyahia/tilda-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Часть серии [Russian API MCP](https://github.com/theYahia/russian-mcp) (50 серверов) by [@theYahia](https://github.com/theYahia).

## Установка

### Claude Desktop

```json
{
  "mcpServers": {
    "tilda": {
      "command": "npx",
      "args": ["-y", "@theyahia/tilda-mcp"],
      "env": { "TILDA_PUBLIC_KEY": "your-public-key", "TILDA_SECRET_KEY": "your-secret-key" }
    }
  }
}
```

### Claude Code

```bash
claude mcp add tilda -e TILDA_PUBLIC_KEY=your-public-key -e TILDA_SECRET_KEY=your-secret-key -- npx -y @theyahia/tilda-mcp
```

### VS Code / Cursor

```json
{ "servers": { "tilda": { "command": "npx", "args": ["-y", "@theyahia/tilda-mcp"], "env": { "TILDA_PUBLIC_KEY": "your-public-key", "TILDA_SECRET_KEY": "your-secret-key" } } } }
```

### Streamable HTTP

```bash
TILDA_PUBLIC_KEY=xxx TILDA_SECRET_KEY=yyy npx @theyahia/tilda-mcp --http --port 3001
# Endpoint: http://localhost:3001/mcp
# Health:   http://localhost:3001/health
```

### Smithery

```bash
npx @smithery/cli install @theyahia/tilda-mcp
```

> Требуется `TILDA_PUBLIC_KEY` и `TILDA_SECRET_KEY`. Получите в [настройках аккаунта Tilda](https://tilda.cc/identity/apikeys/).

## Try this prompt

> *"Скачай статистику просмотров главной страницы tilda-проекта 12345 за неделю"*

The agent will call `get_project_info` → `get_pages` (locate the homepage) → `get_page` for content and combine with analytics from a paired MCP like `yandex-metrika-mcp`.

## Pairs well with

- **[yandex-metrika-mcp](https://github.com/theYahia/yandex-metrika-mcp)** — site traffic and conversion analytics
- **[yandex-webmaster-mcp](https://github.com/theYahia/yandex-webmaster-mcp)** — search queries and indexing for the same site
- **[getcourse-mcp](https://github.com/theYahia/getcourse-mcp)** — RU LMS / online-school platform integration

Browse all 114 servers in the [WWmcp catalog](https://github.com/theYahia/WWmcp).

## Инструменты (5)

| Инструмент | Описание |
|------------|----------|
| `get_projects` | Список проектов |
| `get_project_info` | Подробная информация о проекте (домен, настройки) |
| `get_pages` | Список страниц проекта |
| `get_page` | Полная информация о странице (HTML, CSS, JS) |
| `get_page_export` | Экспорт страницы для самостоятельного хостинга |

## Скиллы

| Скилл | Триггер |
|-------|---------|
| `/skill-get-pages` | Покажи все страницы сайта |
| `/skill-export-page` | Экспортируй страницу |

## Примеры

```
Покажи мои проекты в Tilda
Информация о проекте 12345
Список страниц проекта 12345
Покажи содержимое страницы 67890
Экспортируй страницу 67890
```

## Лицензия

MIT

---

**Part of [WWmcp](https://github.com/theYahia/WWmcp)** — the emerging-markets MCP catalog. ⭐ Star the catalog if you find these servers useful, and [open an issue](https://github.com/theYahia/WWmcp/issues) to request a server for another non-Western API.
