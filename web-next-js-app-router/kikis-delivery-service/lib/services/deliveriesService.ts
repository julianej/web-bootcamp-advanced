
import db from "@/lib/services/db";

export type DeliveryStatus =
  | "active"
  | "accepted"
  | "denied"
  | "fulfilled";

export type DeliveryRequest = {
  id: string;
  pickup: string;
  destination: string;
  status: DeliveryStatus;
};

type DeliveryRow = {
  id: number;
  pickup: string;
  destination: string;
  status: DeliveryStatus;
};

function mapDelivery(row: DeliveryRow): DeliveryRequest {
  return {
    ...row,
    id: String(row.id),
  };
}


// CLIENT rendering of the deliveries is handled by the DeliveryFilter component, 
// AUSGANGSSITUATION 
// which is a client component. The DeliveriesPage component fetches the data from the server and passes it to the DeliveryFilter component for rendering.

// MOCK data for testing purposes 
// const deliveries: DeliveryRequest[] = [
//   { id: "1", 
//     pickup: "Bakery", 
//     destination: "Clock Tower", 
//     status: "active" },
//   {
//     id: "2",
//     pickup: "Harbour",
//     destination: "Hillside Cafe",
//     status: "accepted",
//   },
//   { id: "3", pickup: "Bookshop", destination: "Lighthouse", status: "denied" },
//   {
//     id: "4",
//     pickup: "Market Square",
//     destination: "Train Station",
//     status: "fulfilled",
//   },
// ];




// CREATE
export async function createDelivery(
  pickup: string,
  destination: string
): Promise<DeliveryRequest | undefined> {
  const result = db.prepare(`
    INSERT INTO deliveries (pickup, destination, status)
    VALUES (?, ?, ?)
  `).run(pickup, destination, "active");

  return getDeliveryById(String(result.lastInsertRowid));
}

// CRUD operations for deliveries
// export function getAllDeliveries(): DeliveryRequest[] {
//   return deliveries;
// }


// READ ALL
export async function getAllDeliveries(): Promise<DeliveryRequest[]> {
  const rows = db.prepare(
    "SELECT * FROM deliveries"
  ).all() as DeliveryRow[];

  return rows.map(mapDelivery);
}

// export function getDeliveryById(id: string): DeliveryRequest | null {
// return deliveries.find((d) => d.id === id) || null;


// READ ONE
export async function getDeliveryById(
  id: string
): Promise<DeliveryRequest | undefined> {
  const row = db.prepare(
    "SELECT * FROM deliveries WHERE id = ?"
  ).get(Number(id)) as DeliveryRow | undefined;

  if (!row) return undefined;

  return mapDelivery(row);
}