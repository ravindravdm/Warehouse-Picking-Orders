import type { OrderRowProps } from "@features/orders/types/order";
import { memo } from 'react';
import './OrderRow.css';

const OrderRow = ({ order, onUpdateStatus }: OrderRowProps) => {
  const nextStatus =
    order.status === 'PENDING'
      ? 'PICKING'
      : order.status === 'PICKING'
        ? 'DONE'
        : null;

  return (
    <tr className="order-row">
      <td className="order-id">{order.id}</td>
      <td className="order-client">{order.client}</td>
      <td>
        <span className={`priority-badge priority-${order.priority.toLowerCase()}`}>
          {order.priority}
        </span>
      </td>
      <td className="order-items">{order.items}</td>
      <td>
        <span className={`status-badge status-${order.status.toLowerCase()}`}>
          {order.status}
        </span>
      </td>
      <td>
        {nextStatus && (
          <button
            type="button"
            className="btn btn-action"
            onClick={() => onUpdateStatus(order.id, nextStatus)}
            title={`Move to ${nextStatus}`}
          >
            Update to {nextStatus}
          </button>
        )}
      </td>
      <td className="order-date hide-mobile">
        {new Date(order.createdAt).toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </td>
    </tr>
  );
};

export default memo(OrderRow);
