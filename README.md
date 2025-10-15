# OpenAPI + SDK + React Query

## 使用步驟

## 準備 OpenAPI

放在 `packages/api-spec/openapi.1.0.0.yaml`，可以用 [Swagger Editor](https://editor.swagger.io/) 編輯，或是透過 TypeScript 產生。如果 API 在其他 Repo 可以使用 git submodule 引入。

## 生成 SDK

```bash
pnpm i
pnpm --filter core-sdk generate
pnpm --filter core-sdk build
```
