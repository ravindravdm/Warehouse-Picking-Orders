import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import FiltersPanel from '@features/orders/components/FiltersPanel/FiltersPanel';
import type { OrderStatus, SortOptions } from '@features/orders/types/order';

describe('FiltersPanel', () => {
  const mockOnOrderStatusChange = jest.fn();
  const mockOnSortChange = jest.fn();

  const defaultProps = {
    orderStatusFilter: 'ALL' as OrderStatus | 'ALL',
    sortBy: 'PRIORITY' as SortOptions,
    onOrderStatusChange: mockOnOrderStatusChange,
    onSortChange: mockOnSortChange,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call onOrderStatusChange when filter button is clicked', () => {
    render(<FiltersPanel {...defaultProps} />);

    fireEvent.click(screen.getByRole('button', { name: 'Pending' }));

    expect(mockOnOrderStatusChange).toHaveBeenCalledWith('PENDING');
  });

  it('should call onSortChange when sort option is changed', () => {
    render(<FiltersPanel {...defaultProps} />);

    const select = screen.getByLabelText('Sort By:');
    fireEvent.change(select, { target: { value: 'CREATED_AT' } });

    expect(mockOnSortChange).toHaveBeenCalledWith('CREATED_AT');
  });

  it('should render all filter buttons', () => {
    render(<FiltersPanel {...defaultProps} />);

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pending' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Done' })).toBeInTheDocument();
  });
});
