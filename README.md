# IDP Proyect2 — Identity Provider for Oracle OCI

Monorepo para un portal **self-service de Identity Provider (IdP)** sobre Oracle Cloud Infrastructure. Permite aprovisionar y gestionar recursos de OCI (VCN, compute, Autonomous Database, OKE, budgets, compartments) a través de una API REST Quarkus y un dashboard Next.js.

## Arquitectura

```
idp-proyect2/
├── backend/                          # API REST — Quarkus 3.x + Java 17 + Maven
│   ├── pom.xml
│   └── src/main/java/com/idp/proyect2/
│       ├── config/                   # OciConfigProvider, exception mappers
│       ├── container/                # OKE cluster endpoints
│       ├── database/                 # Autonomous Database endpoints
│       ├── dto/                      # VcnDto, BudgetDto, ClusterDto, ...
│       ├── governance/               # Budgets & compartments endpoints
│       ├── infrastructure/           # Compute & VCN endpoints
│       └── GreetingResource.java     # Health-check /hello
├── frontend/                         # Dashboard — Next.js 16 + TypeScript + Tailwind
│   ├── package.json
│   └── src/
│       ├── app/                      # App Router pages
│       │   ├── page.tsx              # Dashboard (estadísticas, gráficos)
│       │   ├── core-infrastructure/  # Compute + VCN pages
│       │   ├── database/             # Autonomous DB pages
│       │   ├── developer-services/   # OKE clusters + workloads
│       │   └── governance/           # Budgets + compartments
│       ├── components/               # shadcn/ui, layout, charts, forms, shared
│       ├── hooks/                    # useDashboard, useResources
│       └── lib/                      # api-client, endpoints, types, utils
├── .github/modernize/java-upgrade/   # GitHub workflow para upgrades de Java
├── CLAUDE.md                         # Guía para Claude Code
└── README.md
```

## Stack

| Capa     | Tecnología                          |
| -------- | ----------------------------------- |
| Backend  | Quarkus 3.18.2, Java 17, Maven 3.9+ |
| Frontend | Next.js 16, TypeScript 5.9, pnpm 9+ |
| UI       | Tailwind CSS v4, shadcn/ui, Radix primitives |
| Icons    | lucide-react                        |
| OCI SDK  | `oci-java-sdk` 3.62.0 (core, identity, database, containerengine, budget) |
| Testing  | JUnit 5, REST Assured               |

## Prerrequisitos

| Herramienta | Versión | Instalación |
|-------------|---------|-------------|
| Java        | 17+     | [sdkman](https://sdkman.io) / [adoptium](https://adoptium.net) |
| Maven       | 3.9+    | Incluido con el wrapper (`./mvnw`) |
| Node.js     | 22+ LTS | [nvm](https://github.com/nvm-sh/nvm) |
| pnpm        | 9+      | `npm install -g pnpm` |

## Desarrollo

### Backend (puerto :8080)

```bash
cd backend
./mvnw compile              # Compilar
./mvnw quarkus:dev          # Modo desarrollo (hot reload)
./mvnw package              # Build uber-jar
./mvnw test                 # Ejecutar tests
```

### Frontend (puerto :3000)

```bash
cd frontend
pnpm install                # Instalar dependencias
pnpm dev                    # Servidor de desarrollo
pnpm build                  # Build producción
pnpm start                  # Servidor producción
pnpm lint                   # ESLint
pnpm typecheck              # TypeScript check
```

### Verificar

- **Backend** → [http://localhost:8080/api/hello](http://localhost:8080/api/hello)
- **Frontend** → [http://localhost:3000](http://localhost:3000)

## Frontend — Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Dashboard con tarjetas de resumen, budget gauge y gráficos de uso |
| `/core-infrastructure/compute` | Lista de instancias / creación / detalle por ID |
| `/core-infrastructure/vcn` | Lista de VCNs / creación / detalle por ID |
| `/database` | Lista de Autonomous Databases / creación / detalle por ID |
| `/developer-services/clusters` | Lista de clusters OKE / creación / detalle por ID |
| `/developer-services/workloads` | Lista de workloads |
| `/governance/budgets` | Lista de budgets |
| `/governance/compartments` | Lista de compartments |

## Backend — Paquetes

| Paquete | Responsabilidad |
|---------|----------------|
| `com.idp.proyect2.config` | Proveedor de configuración OCI SDK, mapeadores de excepciones |
| `com.idp.proyect2.dto` | DTOs de respuesta (VcnDto, SubnetDto, BudgetDto, AutonomousDatabaseDto, etc.) |
| `com.idp.proyect2.infrastructure` | Recursos REST para compute y VCN |
| `com.idp.proyect2.database` | Recursos REST para Autonomous Database |
| `com.idp.proyect2.container` | Recursos REST para OKE clusters |
| `com.idp.proyect2.governance` | Recursos REST para budgets y compartments |

## Autenticación OCI

El backend resuelve credenciales automáticamente mediante la cadena de proveedores por defecto del SDK de OCI:

1. Variable de entorno `OCI_CONFIG_FILE`
2. Archivo `~/.oci/config` (configurar tenancy OCID, user OCID y API key)
3. Instance / resource principal (cuando corre en OCI)

## shadcn/ui

Agregar componentes desde la CLI:

```bash
cd frontend
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add dialog
```

> ⚠️ **Solo se permite shadcn/ui** — no instalar otras librerías de UI.

## Licencia

<!-- TODO: agregar licencia -->
