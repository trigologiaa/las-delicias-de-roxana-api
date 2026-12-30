# Las Delicias de Roxana API

## Estado

API en NestJS con MikroORM y PostgreSQL.

## Requisitos

- Node, en la versión de `.nvmrc`
- pnpm
- Docker con Compose

## Cómo levantar el proyecto

```bash
nvm use
pnpm install
cp .env.example .env
docker compose up -d --wait db
pnpm migration:up
pnpm start:dev
```

- Health check: <http://localhost:3000/v1/health>
- Documentación: <http://localhost:3000/docs>
- Las variables de entorno están documentadas en `.env.example` y la API las
  valida al arrancar.

La API escucha en <http://localhost:3000>. Postgres queda en el puerto **5433**
del host (`docker compose down` lo detiene; con `-v` además borra los datos).

Para ejecutar la versión compilada: `pnpm build && pnpm start`.

## Scripts

| Comando                                                 | Qué hace                                           |
| ------------------------------------------------------- | -------------------------------------------------- |
| `./scripts/verify.sh`                                   | Verificación completa                              |
| `./scripts/verify.sh fast`                              | Lint, tipos, arquitectura y tests unitarios        |
| `pnpm lint` / `pnpm lint:fix`                           | Biome, ESLint y markdownlint: revisar / corregir   |
| `pnpm lint:biome` / `pnpm lint:eslint` / `pnpm lint:md` | Cada linter por separado                           |
| `pnpm typecheck`                                        | TypeScript sin emitir                              |
| `pnpm arch:check`                                       | Regla de dependencia hexagonal                     |
| `pnpm test`                                             | Tests unitarios, de integración y e2e              |
| `pnpm test:unit`                                        | Dominio y casos de uso                             |
| `pnpm test:integration`                                 | Adaptadores con Postgres real                      |
| `pnpm test:e2e`                                         | Aceptación por HTTP                                |
| `pnpm build`                                            | Compila a `dist/`                                  |
| `pnpm openapi:generate` / `pnpm openapi:check`          | Genera / verifica `openapi.json`                   |
| `pnpm migration:create` / `pnpm migration:up`           | Migraciones de MikroORM (necesitan `DATABASE_URL`) |

## Calidad de código

- **Biome** formateo y lintea todo el repositorio; **ESLint** agrega las reglas
  que usan tipos, las de NestJS, Vitest, unicorn y sonarjs. Las reglas apagadas
  están en `biome.json` y `eslint.config.mjs`.
- Cualquier aviso hace fallar el lint.
- `useImportType` y `consistent-type-imports` quedan apagadas: `import type`
  rompe la inyección de dependencias de NestJS.
- `biome.json` lista una por una las reglas `nursery`. Al actualizar Biome
  (versión fijada) se tiene que revisar la lista.
- **markdownlint-cli2** revisa los `.md` versionados (el README y `.github/`).
  Los párrafos se parten a 80 columnas (Biome, `proseWrap`); `MD013` revisa ese
  largo, salvo en tablas y bloques de código.

## Hooks de Git

Se instalan solos con `pnpm install` (o con `pnpm exec lefthook install`).

| Hook         | Qué hace                                                                    |
| ------------ | --------------------------------------------------------------------------- |
| `pre-commit` | Biome, ESLint y markdownlint sobre los archivos staged; corrige y re-stagea |
| `commit-msg` | commitlint                                                                  |
| `pre-push`   | `./scripts/verify.sh fast`                                                  |

No se usa `--no-verify`.

## Mensajes de commit

```text
<tipo>(us-NN): <descripción en inglés, en imperativo>
```

- Tipos: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`,
  `test`.
- El scope es la user story, en minúscula y obligatorio.
- Encabezado de hasta 72 caracteres, solo ASCII. Cuerpo y pie: líneas de hasta 100.

Ejemplo: `chore(us-03): add biome and lefthook`

## Flujo de ramas

El código se promueve entre ramas en el siguiente orden:

```text
main -> test -> prod
```

| Rama   | Propósito                | Reglas                                              |
| ------ | ------------------------ | --------------------------------------------------- |
| `main` | Desarrollo e integración | Sin force push ni borrado. Se permite push directo. |
| `test` | Pruebas                  | Solo mediante PR. Sin force push ni borrado.        |
| `prod` | Producción               | Solo mediante PR. Sin force push ni borrado.        |

### Promociones

- Las promociones `main -> test` y `test -> prod` se hacen con **merge commit**,
  nunca con squash ni rebase.
- Cada promoción se realiza con un Pull Request.

### Integración continua (CI)

El workflow `.github/workflows/ci.yml` corre `./scripts/verify.sh` en cada push
a `main` y en cada PR a `main`, `test` y `prod`. Usa Postgres como servicio para
integración/e2e y valida los mensajes de commit con
`amann/action-semantic-pull-request`.

- El job `check` es obligatorio para mergear PRs a `test` y `prod`.
- El título del PR sigue el mismo formato que los commits:
  `<tipo>(us-NN): <descripción en inglés, en imperativo>`.
- Un pipeline rojo se tiene que arreglar antes de seguir si indica una falla del
  código.
