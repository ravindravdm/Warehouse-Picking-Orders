import {
  OrderStatus,
  Priority,
  SelectOption,
  SummaryCardConfig,
} from "@features/orders/types/order";

export const ORDER_STATUS_OPTIONS = [
  "ALL",
  "PENDING",
  "PICKING",
  "DONE",
] as const;

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  ALL: "All",
  PENDING: "Pending",
  PICKING: "Picking",
  DONE: "Done",
};

export const SORT_OPTIONS: SelectOption[] = [
  { value: "PRIORITY", label: "Priority" },
  { value: "CREATED_AT", label: "Created At" },
];

export const SUMMARY_CARDS: SummaryCardConfig[] = [
  { key: "total", label: "Total Orders" },
  { key: "pending", label: "Pending", variant: "pending" },
  { key: "picking", label: "Picking", variant: "picking" },
  { key: "done", label: "Done", variant: "done" },
  { key: "itemsWaiting", label: "Items" },
];

export const PRIORITY_RANK: Record<Priority, number> = {
  HIGH: 3,
  MEDIUM: 2,
  LOW: 1,
};
