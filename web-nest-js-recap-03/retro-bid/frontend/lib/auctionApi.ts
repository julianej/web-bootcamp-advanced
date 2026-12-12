
import { apiRequest } from "@/lib/api";
import type { Auction } from "@/types/auction";

// GET all auctions from NestJS
export async function getAuctions(): Promise<Auction[]> {
  return apiRequest<Auction[]>("/auctions", {
    method: "GET",
    cache: "no-store",
  });
}

// GET one auction by ID
export async function getAuction(id: string): Promise<Auction> {
  return apiRequest<Auction>(`/auctions/${id}`, {
    method: "GET",
    cache: "no-store",
  });
}
