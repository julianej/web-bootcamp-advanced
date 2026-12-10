"use client"; 
// enables React state and event handlers.

import { useState } from "react";
import Link from "next/link";
import type { DeliveryRequest } from "@/lib/services/deliveriesService";


type DeliveryFilterProps = {
  deliveries: DeliveryRequest[];
};


// isolate interactivity in the client component.

export default function DeliveryFilter({
  deliveries,
}: DeliveryFilterProps) {
  const [selectedStatus, setSelectedStatus] = useState("all");

  const statuses = [...new Set(deliveries.map((delivery) => delivery.status))];

  const filteredDeliveries =
    selectedStatus === "all"
      ? deliveries
      : deliveries.filter(
          (delivery) => delivery.status === selectedStatus
        );

  return (
    <>
      <div className="delivery-filter">
        <label htmlFor="status-filter">Filter by status:</label>

        <select
          id="status-filter"
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        >
          <option value="all">All</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="deliveries-grid">
        {filteredDeliveries.map((delivery) => (
          <article className="delivery-list-card" key={delivery.id}>
            <div className="delivery-list-header">
              <h2>Delivery #{delivery.id}</h2>

              <span className={`status status-${delivery.status}`}>
                {delivery.status}
              </span>
            </div>

            <div className="delivery-list-info">
              <p>
                <strong>📦 Pickup:</strong> {delivery.pickup}
              </p>

              <p>
                <strong>🏠 Destination:</strong> {delivery.destination}
              </p>
            </div>

            <Link
              href={`/deliveries/${delivery.id}`}
                className="button
                mb-4
                w-full
                rounded-lg
                bg-primary
                px-5 py-4
                font-semibold
                text-primary-foreground
                transition
                hover:brightness-95
                active:translate-y-0
                hover:-translate-y-px
                bg-brand
                "
              >
              View details →
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
