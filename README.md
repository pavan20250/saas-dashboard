# SaaS Dashboard

Production-grade SaaS dashboard built with **Next.js (App Router)**, **TypeScript (strict)**, and **Tailwind CSS**. All async behavior (API calls, delays, failures, polling, pagination, filtering, sorting, mutations) is simulated in the frontend via a **service abstraction layer**. No backend or external APIs—swap the services later for real HTTP calls.

---

## Assignment Overview

| Item | Description |
|------|-------------|
| **Stack** | Next.js 16, React 19, TypeScript (strict), Tailwind CSS 4 |
| **Scope** | Campaign list (filters, sort, pagination, bulk actions), campaign detail (Overview / Assets / Performance), job simulation |
| **Data** | In-memory store + seeded data; services abstract all I/O |
| **State** | React state + custom hooks (no Redux/Zustand); optimistic UI where applicable |

---

## Architecture

### Layered structure

```
┌─────────────────────────────────────────────────────────────┐
│  app/          Routes only. Layout wraps dashboard in shell │
├─────────────────────────────────────────────────────────────┤
│  features/     Domain UI. Campaigns, jobs, shell, design    │
├─────────────────────────────────────────────────────────────┤
│  shared/       Hooks, services, types, lib. Reusable logic  │
├─────────────────────────────────────────────────────────────┤
│  core/         Mock store + seed. Single source of “DB”     │
└─────────────────────────────────────────────────────────────┘
```

- **app/** — Route segments and layouts. No business logic; pages compose features and hooks.
- **features/** — Feature-bound UI: campaigns (list, detail, tabs), jobs, shell (sidebar/header), design-system primitives.
- **shared/** — Types, `delay`/`maybeFail`/`cn`, **services** (campaign, asset, performance, job-simulation), **hooks** that own loading/error and call services.
- **core/mock-data/** — Singleton `MockStore` (in-memory Maps) and `seed.ts`; all services read/write via this store. Replace with API client later without changing hooks’ interfaces.

### Service abstraction

- Every “API” call goes through `shared/services/*` (e.g. `listCampaigns`, `getCampaignById`, `updateCampaign`, `bulkUpdateCampaignStatus`, asset/performance/job APIs).
- Services use `delay()` and `maybeFail()` to simulate latency and failures; they talk to `mockStore` only. No fetch/axios in features.
- Hooks depend on service functions, not on the store directly. Swapping to real HTTP means changing only the service implementations.

### Data flow

- **Read:** Route → Page → Feature component → Custom hook → Service → MockStore → return data; hook sets local state (data, loading, error).
- **Write:** User action → handler in feature or hook → Service (delay + store update) → hook updates local state (and optionally applies optimistic updates).

---

## State Management Strategy

No global client store. State is split as follows:

| Kind | Where it lives | Examples |
|------|----------------|----------|
| **Server-like data** | Custom hooks, `useState` | `useCampaignList` (campaigns, pagination), `useCampaignDetail` (campaign), `usePerformance`, `useAssets`, `useJobSimulation` |
| **Loading / error** | Same hooks | `isLoading`, `error` in each hook; components consume from hook return |
| **List UI state** | List hook | Filters, sort field/direction, page, `selectedIds`, `optimisticStatus` in `useCampaignList` |
| **Optimistic updates** | Hook state | Status updates: apply to local list immediately; on failure, clear optimistic map and refetch |
| **Form state** | React Hook Form | Overview form; `useUnsavedChanges` tracks dirty state and blocks navigation |
| **Transient UI** | Local component state | Modals, sheet open/close, tab index |

Principles:

- **One source of truth per screen:** List data and list UI state live in `useCampaignList`; detail data in `useCampaignDetail`; jobs in `useJobSimulation`.
- **Hooks encapsulate fetching and mutations:** Components call `refetch`, `updateStatus`, `bulkStatusUpdate`, `saveOverview` etc.; hooks call services and update their own state.
- **Debouncing:** Search is debounced in the list hook (`useDebounce`) so the service is called with stable input.
- **No prop drilling of server state:** Pages get data by calling one or a few hooks and passing down only what’s needed (or context if you add it later).

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                 # Redirect to /dashboard
│   ├── globals.css
│   └── dashboard/
│       ├── layout.tsx           # AppShell
│       ├── page.tsx             # Dashboard home
│       ├── campaigns/
│       │   └── [id]/page.tsx    # Campaign detail
│       └── jobs/page.tsx
├── core/mock-data/
│   ├── store.ts                 # MockStore singleton (campaigns, jobs, assets, performance)
│   └── seed.ts                  # seedCampaigns, seedAssets, seedPerformanceMetrics
├── features/
│   ├── design-system/           # Button, Input, Modal, Tabs, Select, Spinner, EmptyState, ErrorMessage
│   ├── shell/                   # AppShell (sidebar, nav)
│   ├── campaigns/               # CampaignListPage, CampaignDetailPage, table, filters, bulk bar, tabs
│   │   ├── overview/            # OverviewTab, OverviewForm
│   │   ├── assets/              # AssetsTab, AssetList, AssetUploadZone
│   │   └── performance/        # PerformanceTab, PerformanceCharts
│   └── jobs/                    # JobsPage, JobList (simulation UI)
├── shared/
│   ├── types/                   # campaign, job, asset, performance
│   ├── lib/                     # utils (cn), delay, maybeFail, formatters
│   ├── services/                # campaign, asset, performance, job-simulation (all use mockStore)
│   └── hooks/                   # useCampaignList, useCampaignDetail, useDebounce, useAssets,
│                                # usePerformance, useJobSimulation, useUnsavedChanges
└── components/ui/               # shadcn-style components (button, card, table, etc.)
```

---

## Features

- **Campaign list:** Sortable table, multi-filter (status, channel), debounced search, pagination, bulk selection, status updates with optimistic UI.
- **Campaign detail:** Tabs — **Overview** (editable form, validation, unsaved-changes warning), **Assets** (drag-and-drop upload simulation, progress, confirm modal), **Performance** (charts with loading/empty/error).
- **Job simulation:** Pending → Processing → Completed/Failed; polling and updates via `job-simulation` service; UI stays logic-free.

---

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Root redirects to `/dashboard`.

## Build

```bash
npm run build
npm start
```
