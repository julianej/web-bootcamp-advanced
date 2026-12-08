This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Page Bases Routing
## 1. Direct data access (in-memory / static data)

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

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

