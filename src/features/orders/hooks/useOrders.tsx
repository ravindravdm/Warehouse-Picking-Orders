import { useCallback, useMemo, useState } from "react";
import { mockOrders } from "../../../data/orders.mock"
import type { Order, SortOptions, OrderStatus } from "../types/order";

const PRIORITY_RANK: Record<string, number> = { HIGH: 3, MEDIUM: 2, LOW: 1 };

export const useOrders = () => {
    const [orders, setOrders] = useState<Order[]>(mockOrders);
    const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus>('ALL');
    const [sortBy, setSortBy] = useState<SortOptions>('CREATED_AT');

    const processedOrders = useMemo(() => {
        let result = [...orders];
        if (orderStatusFilter !== 'ALL') {
            result = result.filter(order => order.status === orderStatusFilter);
        }

        if (sortBy === 'PRIORITY') {
            result.sort(
                (a, b) => PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority]
            );
        }

        if (sortBy === 'CREATED_AT') {
            result.sort(
                (a, b) =>
                    new Date(a.createdAt).getTime() -
                    new Date(b.createdAt).getTime()
            );
        }

        return result;
    }, [orders, orderStatusFilter, sortBy])

    const summary = useMemo(() => {
        return orders.reduce((acc, o) => {
            acc.total++;
            if (o.status === 'PENDING') acc.pending++;
            if (o.status === 'PICKING') acc.picking++;
            if (o.status === 'DONE') acc.done++;
            if (o.status !== 'DONE') acc.itemsWaiting += o.items;
            return acc;
        }, { total: 0, pending: 0, picking: 0, done: 0, itemsWaiting: 0 });
    }, [orders]);

    const updateStatus = useCallback((id: string, newStatus: OrderStatus) => {
        setOrders(prev =>
            prev.map(order =>
                order.id === id ? { ...order, status: newStatus } : order
            )
        );
    }, []);

    return {
        processedOrders,
        summary,
        orderStatusFilter,
        sortBy,
        setOrderStatusFilter,
        setSortBy,
        updateStatus
    }
}

