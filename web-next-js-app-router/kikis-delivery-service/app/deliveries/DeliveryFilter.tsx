
"use client";
// Enables React state and event handlers.

import { useState } from "react";
import Link from "next/link";
import type { DeliveryRequest } from "@/lib/services/deliveriesService";
import { buttonVariants } from "@/components/ui/button";
import FlightPlanButton from "@/components/FlightPlanButton";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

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
        <label htmlFor="status-filter"   className="font-sans text-sm font-semibold text-foreground">
          Filter by status:
        </label>

        <Select
          value={selectedStatus}
          onValueChange={(value) => setSelectedStatus(value ?? "all")}
         >
          <SelectTrigger className="w-full rounded-lg border justify-center border-gray-200 px-3 py-2 text-sm text-gray-700 shadow-none focus:ring-2 focus:ring-gray-200">
            <SelectValue className="justify-center" placeholder="Select status" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel
              className="w-full rounded-lg border justify-center border-gray-200 px-3 py-2 text-sm text-gray-700 shadow-none focus:ring-2 focus:ring-gray-200">
              Status
              </SelectLabel>
              <SelectItem 
                value="all"
                className="rounded-lg px-3 py-2 text-sm text-gray-700 justify-center cursor-pointer focus:bg-gray-100 focus:text-black"
              >All Statuses</SelectItem>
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
          <Card
             className="delivery-list-card font-sans"
            key={delivery.id}
          >
            <CardHeader className="CardHeader delivery-list-header">
              <CardTitle className="CardTitle">Delivery #{delivery.id}</CardTitle>

              <span className={`status status-${delivery.status}`}>
                {delivery.status}
              </span>
            </CardHeader>

            {/* Delivery information */}
            <CardContent className="flex flex-col gap-2">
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
              
              {/* Add to flight plan */}
              <FlightPlanButton
                deliveryId={String(delivery.id)}
              />
            </CardContent>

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
          </Card>
        ))}
      </div>
    </>
  );
}
