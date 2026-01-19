import {
    OrdersTable,
    SummaryPanel,
    FiltersPanel,
} from '../../features/orders';
import { useOrders } from '../../features/orders/hooks/useOrders';
import './OrdersPage.css';

const OrdersPage = () => {
    const {
        processedOrders,
        summary,
        orderStatusFilter,
        sortBy,
        setOrderStatusFilter,
        setSortBy,
        updateStatus,
    } = useOrders();

    return (
        <div className="orders-page">
            <div className="orders-page-header">
                <h1 className="orders-page-title">Warehouse Picking Orders</h1>
            </div>

            <div className="orders-page-summary">
                <SummaryPanel summary={summary} />
            </div>

            <div className="orders-page-filters">
                <FiltersPanel
                    orderStatusFilter={orderStatusFilter}
                    sortBy={sortBy}
                    onOrderStatusChange={setOrderStatusFilter}
                    onSortChange={setSortBy}
                />
            </div>

            <div className="orders-page-table">
                <OrdersTable
                    orders={processedOrders}
                    onUpdateStatus={updateStatus}
                />
            </div>
        </div>
    );
};

export default OrdersPage;
