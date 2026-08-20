# TrueNorth Control Tower

Central de operações para rastrear cargas, validar NCM, acompanhar compliance e automatizar rotinas de comércio exterior.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/truenorth-control-tower` — aplicativo web operacional e rotas da experiência.
- `artifacts/api-server/src/routes/operations.ts` — dashboard, cargas, NCM, automações e seed inicial.
- `lib/api-spec/openapi.yaml` — contrato único da API.
- `lib/db/src/schema/` — tabelas persistidas de cargas, atividade e automações.
- `artifacts/truenorth-design-system-app` — design system TrueNorth consumido pelo app.

## Architecture decisions

- A API é definida primeiro em OpenAPI e gera hooks React Query e schemas Zod.
- O primeiro acesso inicializa poucos dados operacionais de demonstração no banco de desenvolvimento.
- A interface consome o design system TrueNorth como pacote workspace, sem duplicar tokens ou componentes.

## Product

Usuários podem acompanhar indicadores de operação, filtrar e criar cargas, abrir detalhes e atualizar status, validar NCM com estimativa tributária e alertas, e ativar ou desativar automações.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Depois de alterar `lib/api-spec/openapi.yaml`, execute `pnpm --filter @workspace/api-spec run codegen` antes de tocar nos hooks ou rotas.
- Valide com `pnpm run typecheck` e reinicie os workflows gerenciados após mudanças de API ou toolchain.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
