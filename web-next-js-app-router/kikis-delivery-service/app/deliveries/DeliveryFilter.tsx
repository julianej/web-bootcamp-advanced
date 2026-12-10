
"use client";
// Enables React state and event handlers.

import { useState } from "react";
import Link from "next/link";
import type { DeliveryRequest } from "@/lib/services/deliveriesService";
import { buttonVariants } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type DeliveryFilterProps = {
  deliveries: DeliveryRequest[];
};

// Isolate interactivity in the client component.

export default function DeliveryFilter({
  deliveries,
}: DeliveryFilterProps) {

  const [selectedStatus, setSelectedStatus] = useState("all");

  // Get unique statuses from the deliveries.
  const statuses = [...new Set(deliveries.map((delivery) => delivery.status))];

  // Filter deliveries based on the selected status.
  const filteredDeliveries =
    selectedStatus === "all"
      ? deliveries
      : deliveries.filter(
          (delivery) => delivery.status === selectedStatus
        );

  return (
    <>
      {/* Status filter */}
      <div className="mb-6 flex flex-col gap-2 delivery-filter">
        <label htmlFor="status-filter" className="font-semibold">
          Filter by status:
        </label>

        <Select
          value={selectedStatus}
          onValueChange={(value) => setSelectedStatus(value ?? "all")}
        >
          <SelectTrigger id="status-filter" className="w-full max-w-48">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Status</SelectLabel>
              <SelectItem value="all">All Statuses</SelectItem>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {/* Deliveries grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredDeliveries.map((delivery) => (
          <article
            className="CardContent delivery-list-card"
            key={delivery.id}
          >
            <div className="CardHeader delivery-list-header">
              <h2 className="CardTitle">Delivery #{delivery.id}</h2>

              <span className={`status status-${delivery.status}`}>
                {delivery.status}
              </span>
            </div>

            {/* Delivery information */}
            <div className="flex flex-col gap-2">
              <p className="text-sm text-gray-700">
                <strong className="font-semibold text-gray-900">
                  📦 Pickup:
                </strong>{" "}
                {delivery.pickup}
              </p>

              <p className="text-sm text-gray-700">
                <strong className="font-semibold text-gray-900">
                  🏠 Destination:
                </strong>{" "}
                {delivery.destination}
              </p>
            </div>

            {/* Details navigation */}
            <Link
              href={`/deliveries/${delivery.id}`}
              className={buttonVariants({
                variant: "default",
                size: "default",
                className:
                  "mb-4 w-full rounded-lg bg-brand px-5 py-4 font-semibold text-primary-foreground transition hover:brightness-95 active:translate-y-0 hover:-translate-y-px",
              })}
            >
              View details →
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
