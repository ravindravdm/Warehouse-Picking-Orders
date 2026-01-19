import type { Order } from "../features/orders/types/order";

export const mockOrders: Order[] = [
  {
    id: "ORD-001",
    client: "Zara",
    priority: "HIGH",
    items: 12,
    status: "PENDING",
    createdAt: "2024-01-10T08:15:00Z",
  },
  {
    id: "ORD-002",
    client: "H&M",
    priority: "MEDIUM",
    items: 5,
    status: "PICKING",
    createdAt: "2024-01-10T09:10:00Z",
  },
  {
    id: "ORD-003",
    client: "Decathlon",
    priority: "LOW",
    items: 20,
    status: "DONE",
    createdAt: "2024-01-09T16:30:00Z",
  },
];
