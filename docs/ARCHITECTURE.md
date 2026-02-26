# Warehouse Dashboard — Frontend Architecture

## Project Objective

The Warehouse Dashboard is a real-time operations frontend for warehouse management. It provides:

- **Live visibility** of orders and shipments as they move through warehouse stages (Receiving → Put Away → Picking → Pre-Ship Audit → Outbound)
- **Operational KPIs** and interactive charts for monitoring performance
- **Admin CRUD** for managing orders and shipments (admin role only)
- **Role-based access** so viewers see read-only data while admins can create, edit, and delete records

The app connects to a Nest.js backend via REST and WebSockets (Socket.io) to keep data in sync without manual refresh.

---

## Tech Stack

| Layer        | Technology                                |
|-------------|--------------------------------------------|
| Framework   | Next.js 16 (App Router)                    |
| UI          | React 19, Tailwind CSS 4, shadcn/ui (Radix)|
| Data        | Axios, Socket.io-client                    |
| Forms       | React Hook Form                            |
| Charts      | Recharts                                   |
| State       | React Context (client)                     |

---

## Folder Structure

```
src/
├── app/                    # Next.js App Router pages & layouts
│   ├── layout.tsx          # Root layout (fonts, Toaster, AuthLayout)
│   ├── page.tsx           # Dashboard (/) 
│   ├── login/page.tsx     # Login (/login)
│   └── admin/
│       ├── layout.tsx     # Admin layout
│       └── page.tsx       # Admin CRUD (/admin)
│
├── components/ui/         # Reusable UI primitives (shadcn)
│   ├── button.tsx
│   ├── input.tsx
│   ├── sheet.tsx
│   └── ...
│
├── features/
│   ├── dashboard/         # Dashboard feature
│   │   ├── components/    # KpiBar, KanbanBoard, ChartsSection, etc.
│   │   ├── constants/     # KPI labels, Kanban columns
│   │   ├── types/         # KanbanItem
│   │   └── utils/         # computeKpis, groupByStatus, chartData
│   │
│   └── admin/             # Admin feature
│       ├── components/    # OrderForm, ShipmentForm, Tables
│       ├── constants/     # Status options
│       └── types/         # Form types
│
├── shared/
│   ├── api/               # API client, endpoints, auth
│   ├── components/        # AuthGuard, AdminOnly, AppShell, AppSidebar
│   ├── context/           # RealtimeProvider, socket
│   ├── types/             # Order, Shipment, Kpis, Auth
│   └── utils/              # auth-storage, logout, formatDate
│
└── lib/
    └── utils.ts           # cn() (clsx + tailwind-merge)
```

---

## Architecture Overview

### Feature-based layout

Code is grouped by feature (`dashboard`, `admin`) rather than by type. Each feature owns its components, constants, types, and utils. Shared concerns (API, auth, context) live under `shared/`. This keeps related logic together and makes it easier to scale.

### Layered responsibilities

1. **App layer** (`src/app/`): Routing, layouts, and page composition. Minimal logic.
2. **Feature layer** (`src/features/`): Business logic and feature-specific UI.
3. **Shared layer** (`src/shared/`): Cross-cutting concerns (API, auth, real-time, generic components).
4. **UI layer** (`src/components/ui/`): Headless or low-logic primitives.

---

## Key Flows

### Authentication

- **Login**: `POST /auth/login` with username/password. Response returns JWT and user (id, username, role).
- **Storage**: Token and user stored in `sessionStorage` via `auth-storage.ts`.
- **Guarding**: `AuthGuard` redirects unauthenticated users to `/login`. `AdminOnly` hides/shows UI by role. `/admin` redirects viewers to `/`.
- **API**: Axios interceptor adds `Authorization: Bearer <token>` to requests. On 401, clears auth and redirects to login.

### Real-time data

- **Context**: `RealtimeProvider` exposes `orders` and `shipments` from a single source of truth.
- **Initial load**: Fetches orders and shipments from REST on mount.
- **Socket.io**: Connects with token in handshake. Listens for `orderCreated`, `orderUpdated`, `orderDeleted`, `shipmentCreated`, etc., and updates the context.
- **Fallback**: If disconnected for ~30s, falls back to polling every 30s.

### Role-based UI

| Route     | Viewer        | Admin                    |
|----------|----------------|---------------------------|
| `/`      | Dashboard only | Dashboard + Admin link    |
| `/admin` | Redirect to `/`| Full CRUD                 |

---

## Main Components

| Component           | Purpose                                           |
|--------------------|----------------------------------------------------|
| `AuthLayout`       | Wraps app with `AuthGuard`; uses `RealtimeProvider` and `AppShell` for authenticated routes |
| `AppShell`         | Layout shell: sidebar + header + main content      |
| `AppSidebar`       | Responsive nav; role-based links; mobile sheet     |
| `RealtimeProvider`| Fetches and syncs orders/shipments via REST + socket |
| `DashboardContent`| Composes `ChartsSection`, `KpiBar`, `KanbanBoard`  |
| `KanbanBoard`      | Orders/shipments grouped by status columns         |

---

## API Integration

- **Base URL**: `NEXT_PUBLIC_API_URL` or `/api` (Next.js rewrites to backend).
- **Client**: Axios instance in `shared/api/client.ts` with interceptors for auth and 401/403 handling.
- **Endpoints**: CRUD for orders, shipments; `GET /metrics` for KPIs; `POST /auth/login` for auth.

---

## Configuration

| Variable              | Description                      | Default              |
|-----------------------|----------------------------------|----------------------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL             | `http://localhost:3000` |
| `NEXT_PUBLIC_WS_URL`  | WebSocket server URL             | same as API          |

Next.js rewrites `/api/*` and `/socket.io/*` to the configured backend when needed.
