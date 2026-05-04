# cursor-rules-for-backstage

> AI-powered Cursor rules for generating production-ready Backstage / RHDH plugins — with RBAC, NFS architecture, MUI design system, 6-locale i18n, and full test coverage from a single Figma URL.

---

## What This Is

A set of three [Cursor](https://cursor.sh) `.mdc` rules that together turn a Figma design URL into a complete, production-ready [Red Hat Developer Hub (RHDH)](https://developers.redhat.com/rhdh) / [Backstage](https://backstage.io) plugin — including frontend, backend, permissions, translations, and tests.

| Rule | Covers |
|------|--------|
| `backstage-plugin-patterns.mdc` | 3-package workspace, NFS alpha + legacy exports, PageBlueprint, ApiBlueprint, Knex migrations, changesets |
| `figma-design-system.mdc` | Figma MCP → MUI v5 mapping, theme tokens, zero hardcoded strings, i18n wiring |
| `testing-patterns.mdc` | Jest + RTL unit tests, Playwright E2E per locale, RBAC coverage, axe-core a11y |

---

## Prerequisites

- [Cursor IDE](https://cursor.sh) (v0.40+)
- [Figma account](https://figma.com) with a Personal Access Token
- Node.js 18+, Yarn 4+

---

## Setup

### 1. Clone this repo into your Backstage workspace

```bash
git clone https://github.com/your-org/cursor-rules-for-backstage.git
cp -r cursor-rules-for-backstage/.cursor ./
```

Or add as a git submodule:

```bash
git submodule add https://github.com/your-org/cursor-rules-for-backstage.git .cursor-rules
cp -r .cursor-rules/.cursor ./
```

### 2. Configure Figma MCP

Create or edit `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "figma-developer-mcp": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp"],
      "env": {
        "FIGMA_API_KEY": "<your-figma-personal-access-token>"
      }
    }
  }
}
```

### 3. Enable in Cursor Settings

Go to **Cursor Settings → MCP Servers** and toggle `figma-developer-mcp` on. You should see a green dot when it connects.

---

## Usage

Open Cursor and use this prompt:

```
Using the Figma MCP, fetch the design from:
<your-figma-url>

Create a complete RHDH Backstage plugin named "<your-plugin-name>"
that implements the design exactly.

Follow all rules in .cursor/rules/ including:
- backstage-plugin-patterns.mdc
- figma-design-system.mdc
- testing-patterns.mdc

Generate the full workspace structure including frontend, backend,
and common packages, RBAC permissions, i18n for 6 locales
(en, de, es, fr, it, ja), and unit + E2E tests.
```

Cursor will automatically activate all three rules based on the file paths being generated and scaffold the complete plugin.

---

## What Gets Generated

```
my-plugin/
├── plugins/
│   ├── my-plugin/              # Frontend — React + MUI v5
│   │   └── src/
│   │       ├── alpha/          # NFS exports (PageBlueprint, ApiBlueprint)
│   │       ├── components/     # Pixel-perfect from Figma
│   │       ├── hooks/          # usePermission, useTranslation
│   │       └── translations/   # en de es fr it ja
│   ├── my-plugin-backend/      # Express router + Knex DB
│   │   └── src/
│   │       ├── database/       # Migrations + DB client
│   │       └── service/        # router.ts
│   └── my-plugin-common/       # Shared permissions + types
│       └── src/
│           ├── permissions.ts  # createPermission()
│           └── types.ts
├── e2e-tests/                  # Playwright — one project per locale
├── examples/
│   └── rbac-policies.csv
└── app-config.yaml
```

---

## Rule Highlights

### `backstage-plugin-patterns.mdc`
- Generates a proper **3-package workspace** (`-frontend`, `-backend`, `-common`) with correct `package.json` exports
- Dual export paths: `src/alpha/` (New Frontend System) **and** `plugin.ts` (legacy) for backward compatibility
- Uses `path` (not `defaultPath`) in PageBlueprint to avoid `EXTENSION_OUTPUT_MISSING` errors
- `NavItemBlueprint` defined inside `alpha/index.tsx` — never shadows `createRouteRef` import
- Knex DB migrations in `migrations/` folder, SQLite for dev, PostgreSQL-compatible for production
- Auto-generates `.changeset/config.json` with `fixed` group so all 3 packages version together

### `figma-design-system.mdc`
- Converts Tailwind/inline styles → **MUI `sx` props** (`className="flex gap-4"` → `sx={{ display: 'flex', gap: 2 }}`)
- Maps hardcoded hex values → **theme palette tokens** (`#0066CC` → `theme.palette.primary.main`)
- Replaces inline SVGs → **`@mui/icons-material`** named imports
- Wraps every page in `<Page themeId="..."><Header /><Content>` from `@backstage/core-components`
- **Zero hardcoded strings** — all text goes through `t('section.key')` via `useTranslation()`

### `testing-patterns.mdc`
- Unit tests use `renderInTestApp` + `TestApiProvider` + `QueryClientProvider`
- Every component test covers **both** `allowed: true` and `allowed: false` RBAC paths
- Playwright config generates **one browser project per locale** and runs them in parallel
- `axe-core` accessibility scan embedded in every E2E suite (WCAG 2.1 AA)

---

## Example

See [`examples/my-scorecard/`](./examples/my-scorecard/) for a fully generated plugin with:
- Scorecard list + create flow from a Figma design
- RBAC: read / write / delete permissions
- 6-locale translations
- Jest unit tests + Playwright E2E suite

---

## Docs

- [Setup Guide](./docs/setup.md) — detailed MCP + Cursor configuration
- [Prompt Guide](./docs/prompt-guide.md) — how to write effective prompts
- [Rules Explained](./docs/rules-explained.md) — deep dive into each rule

---

## Contributing

PRs welcome. If you add a new rule or improve an existing one, please:

1. Test it against a real Backstage workspace
2. Add an example output under `examples/`
3. Update `docs/rules-explained.md`

---

## License

MIT
