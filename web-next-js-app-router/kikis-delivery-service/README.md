This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).


## Page Bases Routing
## 1. Direct data access (in-memory / static data)

Next.js 16 App Router project with server components, client components, server functions, route handlers, and SQLite.
First, run the development server:

```bash

app/
├── globals.css
├── layout.tsx
├── page.tsx
└── deliveries/
    ├── page.tsx
    └── [id]/
        └── page.tsx
├── lib/
    ├── services
        └── deliveriesService.tsx
```

<img width="2652" height="1824" alt="Bildschirmfoto 2026-12-07 um 16 26 24" src="https://github.com/user-attachments/assets/09506232-77d1-4939-90ba-89f44b6a4029" />
<img width="2280" height="1662" alt="Bildschirmfoto 2026-12-07 um 16 20 16" src="https://github.com/user-attachments/assets/7f0c70c2-5811-406c-81db-79b97950f76c" />
<img width="2768" height="1724" alt="Bildschirmfoto 2026-12-07 um 16 26 10" src="https://github.com/user-attachments/assets/72bbeb63-4f43-4f5d-b5dd-9f80f6654ff8" />


## Add a “New Delivery” Form with a Server Function


```bash
kikis-delivery-service/
├── app/
│   └── deliveries/
│       └── new/
│           ├── page.tsx
│           └── style.css
│       └── [id]/
│           ├── page.tsx
└── public/
    └── kiki-3.png
```

## Move the Server Function into Its Own File
![Next.js Architecture](./public/next-architecture-action.png)



## Expose the Deliveries as an API Route

```bash
app/
└── api/
    └── deliveries/
        ├── route.ts
        └── [id]/
            └── route.ts
```


### 2. API Route Handler – HTTP GET

A Next.js API Route Handler exposes delivery data through an HTTP endpoint. It uses the `GET` method to retrieve all deliveries and returns the result as JSON.

```ts
export async function GET() {
  const deliveries = getAllDeliveries();

  return NextResponse.json(deliveries);
}
```

**How it works:**
1. `GET()` handles incoming HTTP GET requests.
2. `getAllDeliveries()` retrieves all delivery records from the service.
3. `NextResponse.json()` serializes the data into a JSON response.
4. The client receives the delivery data via `/api/deliveries`.

**Use case:** Making delivery data accessible through an HTTP API, for example to client-side components or external applications.



## 3. Dynamic Route Parameters (URL parameters)

```ts
export default async function DeliveryPage({ params }: Props) {
  const { id } = await params;}
```

![Next.js Architecture](./public/next-architecture-route.png)


## Learn More
![Next.js Architecture](./public/next-editing-delivery.png)

## Application Architecture – Frontend & Backend

Kiki's Delivery Service is a **full-stack Next.js application**. It combines frontend functionality (user interface) and backend functionality (API, business logic and database access) within a single project.

### 1. Frontend – User Interface

The frontend is responsible for displaying information and allowing users to interact with the application.

**Main components:**
- `app/page.tsx` – Welcome page
- `app/deliveries/page.tsx` – Delivery overview
- React components – Forms, buttons and navigation
- CSS – Styling and responsive layouts
- Client Components – Browser-side interactions

### 2. Backend – Server-side Logic

The backend handles data processing, business logic, API requests and database communication.

**Main components:**
- `app/api/deliveries/route.ts` – API Route Handler (HTTP endpoints)
- `lib/services/deliveriesService.ts` – Business logic and delivery operations
- `lib/db.ts` – Database connection
- `instrumentation.ts` – Database initialization
- `better-sqlite3` – SQLite database driver

### 3. Database – Persistent Storage

SQLite stores the application's delivery records persistently.

- `data/kikis.sqlite` – Database file
- `deliveries` – Database table containing delivery records

### 4. Data Access – Internal and External API Routing

There are two main ways to access backend data in Next.js:

**Internal access – Direct Service Calls**

Server Components can call service functions directly without making an HTTP request.

```tsx
import { getAllDeliveries } from "@/lib/services/deliveriesService";

export default function DeliveriesPage() {
  const deliveries = getAllDeliveries();

  return <div>{/* Render deliveries */}</div>;
}
```

Use case: Server-rendered pages that need delivery data.

**External access – HTTP API Routes**

Route Handlers expose backend functionality through HTTP endpoints. External applications and Client Components can communicate with the API using `fetch()`.

```ts
export async function GET() {
  const deliveries = getAllDeliveries();

  return NextResponse.json(deliveries);
}
```

Example endpoint:

```http
GET /api/deliveries
```

Use case: Browser-side interactions, mobile applications and external clients.

### 5. CRUD Operations – Managing Delivery Data

The API supports the four fundamental database operations:

| Operation | HTTP Method | Endpoint | Purpose |
|---|---|---|---|
| Create | POST | `/api/deliveries` | Create a delivery |
| Read | GET | `/api/deliveries` | Retrieve all deliveries |
| Update | PATCH | `/api/deliveries/[id]` | Edit a delivery |
| Delete | DELETE | `/api/deliveries/[id]` | Remove a delivery |

### 6. Application Data Flow

```text
FRONTEND (React / Next.js)
        |
        | Internal: Direct Service Call
        | External: HTTP Request (fetch)
        |
        v
BACKEND (Next.js Server)
        |
        v
API ROUTE HANDLERS
        |
        v
DELIVERY SERVICE
        |
        v
DATABASE CONNECTION (better-sqlite3)
        |
        v
SQLITE DATABASE (kikis.sqlite)
```

### 7. Technology Overview

| Technology | Responsibility |
|---|---|
| React | User interface |
| Next.js App Router | Routing and full-stack application framework |
| TypeScript | Static typing |
| Route Handlers | Backend API |
| Server Components | Server-side rendering and data access |
| Client Components | Browser-side interactions |
| better-sqlite3 | Database driver |
| SQLite | Persistent data storage |

**Key takeaway:** Next.js is a full-stack framework. It allows frontend components, backend API routes, server-side business logic and database access to coexist within one application. Server Components can access backend services directly, while Client Components and external applications can communicate through HTTP API routes.


To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

