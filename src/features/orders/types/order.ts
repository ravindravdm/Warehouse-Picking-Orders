import { ORDER_STATUS_OPTIONS, SORT_OPTIONS } from "@features/orders/constants/constants";

export type Priority = "HIGH" | "MEDIUM" | "LOW";
export type SortOptions = (typeof SORT_OPTIONS)[number]["value"];
export type OrderStatus = (typeof ORDER_STATUS_OPTIONS)[number];

export interface SelectOption {
  value: string;
  label: string;
}

export interface Order {
  id: string;
  client: string;
  priority: Priority;
  items: number;
  status: OrderStatus;
  createdAt: string;
}

export interface OrdersSummary {
  total: number;
  pending: number;
  picking: number;
  done: number;
  itemsWaiting: number;
}

export interface FilterPanelProps {
  orderStatusFilter: OrderStatus | "ALL";
  sortBy: SortOptions;
  onOrderStatusChange: (status: OrderStatus | "ALL") => void;
  onSortChange: (sort: SortOptions) => void;
}

export interface OrderTableProps {
  orders: Order[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}

export interface OrderRowProps {
  order: Order;
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}

export type SummaryCardVariant = "default" | "pending" | "picking" | "done";

export interface SummaryCardConfig {
  key: keyof OrdersSummary;
  label: string;
  variant?: SummaryCardVariant;
}
