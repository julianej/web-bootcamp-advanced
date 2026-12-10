import { getAllDeliveries } from "@/lib/services/deliveriesService";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
) {
  const { id } = await params;

  console.log("REQUESTED ID:", id);

  const deliveries = await getAllDeliveries();

  console.log("DELIVERIES FROM DATABASE:", deliveries);

  const delivery = deliveries.find(
    (delivery) => delivery.id === id
  );

  console.log("MATCHING DELIVERY:", delivery);

  if (!delivery) {
    return Response.json(
      { message: "Delivery not found" },
      { status: 404 }
    );
  }

  return Response.json(delivery);
}