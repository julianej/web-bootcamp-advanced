
import { create } from "zustand";

// Define the shape of the global flight plan state.
interface FlightPlanState {
  deliveryIds: string[];

  addToPlan: (id: string) => void;
  removeFromPlan: (id: string) => void;
  clearPlan: () => void;
}

// Create the Zustand store.
export const useFlightPlanStore = create<FlightPlanState>((set) => ({

  // Initial state.
  deliveryIds: [],

  // Add a delivery to the flight plan.
  addToPlan: (id) =>
    set((state) => ({
      deliveryIds: [...state.deliveryIds, id],
    })),

  // Remove a delivery from the flight plan.
  removeFromPlan: (id) =>
    set((state) => ({
      deliveryIds: state.deliveryIds.filter(
        (deliveryId) => deliveryId !== id
      ),
    })),

  // Clear the entire flight plan.
  clearPlan: () => set({ deliveryIds: [] }),

}));
