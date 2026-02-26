# Warehouse Dashboard — Real-Time Operations

A real-time warehouse operations dashboard for floor staff. Displays current activity, at-risk items, and operational Kanban columns. Auto-updates via WebSockets without manual refresh.

---

## How to Run

```bash
# Install dependencies
yarn install

# Create .env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:3000
# NEXT_PUBLIC_WS_URL=http://localhost:3000

# Start development server
yarn dev
```

App runs at [http://localhost:3000](http://localhost:3000).

**Different port** (if backend uses 3000):

```bash
yarn dev -p 3001
```

**Requirement:** Nest.js backend must be running at the configured URL.

---

## Project Scope Coverage

| Requirement                   | Status                                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| **1.A High-Level KPIs**       | ✅ Total orders (today), total units, total pallets, % on-time                     |
| **1.B Receiving**             | ✅ Shipments at dock, carrier, pallets, dock, status (Scheduled/Arrived/Unloading) |
| **1.B Put Away**              | ✅ Pallets pending; capacity % (mock if backend has no field)                      |
| **1.B Picking**               | ✅ Active orders, assigned picker, units, priority score                           |
| **1.B Pre-Ship Audit**        | ✅ Orders waiting/audited; pass rate (mock if backend has no field)                |
| **1.B Outbound**              | ✅ Orders/shipments, carrier, dock, status, at-risk highlighting                   |
| **2 Order & Shipment models** | ✅ Backend models (this frontend consumes them)                                    |
| **3 Real-time updates**       | ✅ Socket.io; fallback polling when disconnected                                   |
| **4 Admin / Control**         | ✅ Admin page, CRUD forms, responsive layout                                       |
| **5 Prioritization**          | ✅ At-risk highlighting, aging orders, priority score                              |

---

## Architecture Decisions

**Tech stack:** Next.js 16 (App Router), React 19, Tailwind CSS 4, shadcn/ui, Axios, Socket.io-client, Recharts.

**Feature-based structure:** Code split by feature (`dashboard`, `admin`) instead of by type. Shared concerns (API, auth, real-time) live in `shared/`.

**Real-time flow:** `RealtimeProvider` fetches orders and shipments on mount, subscribes to Socket.io events (`orderCreated`, `orderUpdated`, etc.), and exposes a single source of truth. If WebSocket stays disconnected >30s, polling every 30s is used.

**Auth:** JWT via `sessionStorage`. `AuthGuard` for protected routes; role-based UI (viewer vs admin). Admin can CRUD; viewers read-only.

**Kanban:** Orders and shipments grouped by status. Drag-and-drop between columns updates status via API. Shipment status mapped to columns (Scheduled→Receiving, Arrived→Put Away, Unloading→Outbound).

---

## Improvements With More Time

- **Tests:** Unit tests (utils, components) and E2E for critical flows
- **CI/CD:** Automated build and deploy
- **Accessibility:** WCAG audit, keyboard shortcuts, screen reader tweaks
- **Performance:** Virtualized lists for large datasets, lazy-loaded admin route
- **Offline:** Advanced offline support or clearer offline UX
