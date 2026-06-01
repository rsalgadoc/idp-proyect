# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**IDP Proyect2** — Identity Provider (IdP) self-service portal for Oracle Cloud Infrastructure. Aprovisiona y gestiona recursos de OCI (VCN, compute, Autonomous Database, OKE, budgets, compartments) a través de una API REST Quarkus y un dashboard Next.js.

## Architecture

```
idp-proyect2/
├── backend/          # Quarkus 3.x + Java 17 (REST API, OCI SDK)
│   ├── pom.xml
│   └── src/main/java/com/idp/proyect2/
│       ├── config/             # OCI config provider, exception mappers
│       ├── container/          # OKE cluster resources
│       ├── database/           # Autonomous Database resources
│       ├── dto/                # VcnDto, BudgetDto, ClusterDto, etc.
│       ├── governance/         # Budgets & compartments resources
│       ├── infrastructure/     # Compute & VCN resources
│       └── GreetingResource.java
├── frontend/         # Next.js 16 (App Router) + TypeScript + Tailwind v4
│   ├── package.json
│   └── src/
│       ├── app/                # Pages (Dashboard, compute, VCN, DB, OKE, budgets)
│       ├── components/         # UI (shadcn), layout, charts, forms, shared
│       ├── hooks/              # useDashboard, useResources
│       └── lib/                # api-client, endpoints, types, utils
├── .github/modernize/java-upgrade/   # Java upgrade GitHub workflow
└── README.md
```

## Commands

### Backend (Quarkus / Maven)

```bash
cd backend
./mvnw compile              # Compile
./mvnw quarkus:dev          # Dev mode (hot reload on :8080)
./mvnw package              # Build uber-jar
./mvnw test                 # Run tests (JUnit 5 + REST Assured)
```

### Frontend (Next.js / pnpm)

```bash
cd frontend
pnpm install                # Install dependencies
pnpm dev                    # Dev server on :3000
pnpm build                  # Production build
pnpm start                  # Start production server
pnpm lint                   # ESLint
pnpm typecheck              # TypeScript check (tsc --noEmit)
```

### Add shadcn/ui component

```bash
cd frontend
pnpm dlx shadcn@latest add <component>
```

## Tech Stack

### Backend
- **Framework:** Quarkus 3.18.2 (`io.quarkus.platform:quarkus-bom`)
- **Language:** Java 17 (source/target)
- **Build:** Maven (wrapper: `./mvnw`)
- **REST:** `quarkus-rest-jackson` (RESTEasy Reactive)
- **OCI SDK:** `oci-java-sdk` v3.62.0 — modules: `core`, `identity`, `identitydataplane`, `database`, `containerengine`, `budget`
- **CDI:** `quarkus-arc`
- **Test:** `quarkus-junit5` + REST Assured

### Frontend
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5.9
- **Package manager:** pnpm 9+
- **Styling:** Tailwind CSS v4 + `tailwind-merge` + `clsx`
- **UI:** shadcn/ui (Radix primitives: checkbox, dialog, label, select, separator, slot, tabs)
- **Icons:** lucide-react
- **Lint:** ESLint 9 + `eslint-config-next`

## Key Packages

| Package | Responsibility |
|---------|---------------|
| `com.idp.proyect2.config` | OCI SDK config, exception mappers (GenericExceptionMapper, OciExceptionMapper) |
| `com.idp.proyect2.dto` | DTOs (VcnDto, SubnetDto, BudgetDto, AutonomousDatabaseDto, ClusterDto, etc.) |
| `com.idp.proyect2.infrastructure` | Compute & VCN REST resources |
| `com.idp.proyect2.database` | Autonomous Database REST resources |
| `com.idp.proyect2.container` | OKE cluster REST resources |
| `com.idp.proyect2.governance` | Budget & compartment REST resources |

## Frontend Routes (App Router)

| Route | Page |
|-------|------|
| `/` | Dashboard (stat cards, budget gauge, resource charts) |
| `/core-infrastructure/compute` | Compute instances list / create / [id] |
| `/core-infrastructure/vcn` | VCN list / new / [id] |
| `/database` | Autonomous DB list / create / [id] |
| `/developer-services/clusters` | OKE clusters list / new / [id] |
| `/developer-services/workloads` | Workloads list |
| `/governance/budgets` | Budgets list |
| `/governance/compartments` | Compartments list |

## OCI Authentication

Credentials resolved via OCI SDK default provider chain:
1. `OCI_CONFIG_FILE` env var
2. `~/.oci/config` file (set up tenancy OCID, user OCID, API key)
3. Instance / resource principal (when running on OCI)

## Guidelines

- **UI:** Only shadcn/ui components are permitted — no other UI libraries.
- **Backend:** Follow Quarkus RESTEasy Reactive patterns; use Jakarta REST annotations.
- **Style:** Tailwind CSS v4 utility classes; prefer `cn()` from `@/lib/utils` for conditional classes.
