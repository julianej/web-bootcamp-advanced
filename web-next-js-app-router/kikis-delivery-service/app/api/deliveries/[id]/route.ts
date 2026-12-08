
import { getAllDeliveries } from "@/lib/services/deliveriesService";

type RouteContext = {
  params: Promise<{ id: string }>;
};


// Add an HTTP endpoint so a client outside your UI could read the deliveries.

export async function GET(
  request: Request,
  { params }: RouteContext
) {
  // 1. Await the dynamic route parameters ASYNC 
  /// params are the dynamic values extracted from the URL.
//   The [id] folder tells Next.js that id is a dynamic route parameter.
  const { id } = await params;

  // 2. Retrieve all deliveries.
  const deliveries = getAllDeliveries();

  // 3. Find the delivery matching the ID.
  const delivery = deliveries.find(
    (delivery) => String(delivery.id) === id
  );

  // 4. Return 404 if no delivery exists.
  if (!delivery) {
    return Response.json(
      { message: "Delivery not found" },
      { status: 404 }
    );
  }

  // 5. Return the matching delivery.
  return Response.json(delivery);
}
