import OrderRow from '@features/orders/components/OrderRow/OrderRow';
import type { OrderTableProps, Order } from '@features/orders/types/order';
import './OrdersTable.css';

const OrdersTable = ({ orders, onUpdateStatus }: OrderTableProps) => {

  return (
    <section className="orders-table-section">
      <div className="table-header">
        <h3 className="table-title">Order List</h3>
      </div>
      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Client</th>
              <th>Priority</th>
              <th>Items</th>
              <th>Status</th>
              <th>Status Update</th>
              <th className="hide-mobile">Created At</th>
            </tr>
          </thead>
          <tbody>
            {orders && orders.length > 0 ? (
              orders.map((order: Order) => (
                <OrderRow key={order.id} order={order} onUpdateStatus={onUpdateStatus} />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="empty-state">
                  No orders found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default OrdersTable;
