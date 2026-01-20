import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import OrdersTable from '@features/orders/components/OrdersTable/OrdersTable';
import { mockOrders } from '@data/orders.mock';

// Mock the OrderRow component
jest.mock('@features/orders/components/OrderRow/OrderRow', () => {
  return function MockOrderRow({ order }: any) {
    return (
      <tr data-testid={`order-row-${order.id}`}>
        <td>{order.id}</td>
      </tr>
    );
  };
});

describe('OrdersTable', () => {
  const mockOnUpdateStatus = jest.fn();

  it('should render all order rows', () => {
    render(<OrdersTable orders={mockOrders} onUpdateStatus={mockOnUpdateStatus} />);

    mockOrders.forEach(order => {
      expect(screen.getByTestId(`order-row-${order.id}`)).toBeInTheDocument();
    });
  });

  it('should display empty state when no orders', () => {
    render(<OrdersTable orders={[]} onUpdateStatus={mockOnUpdateStatus} />);

    expect(screen.getByText('No orders found')).toBeInTheDocument();
    expect(screen.queryByTestId(/order-row-/)).not.toBeInTheDocument();
  });
});
