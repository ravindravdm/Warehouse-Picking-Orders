export type Priority = "HIGH" | "MEDIUM" | "LOW";
export type OrderStatus = "ALL" | "PENDING" | "PICKING" | "DONE";
export type SortOptions = "PRIORITY" | "CREATED_AT";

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
