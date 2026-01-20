import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import OrderRow from '@features/orders/components/OrderRow/OrderRow';
import type { Order } from '@features/orders/types/order';

describe('OrderRow', () => {
  const mockOnUpdateStatus = jest.fn();

  const mockOrder: Order = {
    id: 'ORD-001',
    client: 'Acme Corp',
    priority: 'HIGH',
    items: 5,
    status: 'PENDING',
    createdAt: '2024-01-15T10:30:00Z',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should show update button for PENDING and PICKING orders', () => {
    const { rerender } = render(
      <table>
        <tbody>
          <OrderRow order={mockOrder} onUpdateStatus={mockOnUpdateStatus} />
        </tbody>
      </table>
    );

    expect(screen.getByRole('button', { name: /Update to PICKING/i })).toBeInTheDocument();

    rerender(
      <table>
        <tbody>
          <OrderRow order={{ ...mockOrder, status: 'PICKING' }} onUpdateStatus={mockOnUpdateStatus} />
        </tbody>
      </table>
    );

    expect(screen.getByRole('button', { name: /Update to DONE/i })).toBeInTheDocument();
  });

  it('should not show update button for DONE orders', () => {
    render(
      <table>
        <tbody>
          <OrderRow order={{ ...mockOrder, status: 'DONE' }} onUpdateStatus={mockOnUpdateStatus} />
        </tbody>
      </table>
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
