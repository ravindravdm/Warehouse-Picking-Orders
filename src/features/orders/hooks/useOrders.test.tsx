import '@testing-library/jest-dom';
import { renderHook, act } from '@testing-library/react';
import { useOrders } from '@features/orders/hooks/useOrders';

describe('useOrders', () => {
  beforeAll(() => {
    jest.spyOn(console, 'log').mockImplementation(() => { });
  });

  afterAll(() => {
    jest.restoreAllMocks();
  });

  it('should initialize with correct default values', () => {
    const { result } = renderHook(() => useOrders());

    expect(result.current.orderStatusFilter).toBe('ALL');
    expect(result.current.sortBy).toBe('CREATED_AT');
    expect(result.current.summary.total).toBe(result.current.processedOrders.length);
  });

  it('should filter orders by status', () => {
    const { result } = renderHook(() => useOrders());

    const allOrders = result.current.processedOrders;
    const expectedPendingCount = allOrders.filter(o => o.status === 'PENDING').length;

    act(() => {
      result.current.setOrderStatusFilter('PENDING');
    });

    expect(result.current.processedOrders).toHaveLength(expectedPendingCount);
    expect(result.current.processedOrders.every(o => o.status === 'PENDING')).toBe(true);
  });

  it('should update order status', () => {
    const { result } = renderHook(() => useOrders());

    const pendingOrder = result.current.processedOrders.find(o => o.status === 'PENDING');
    if (!pendingOrder) return;

    act(() => {
      result.current.updateStatus(pendingOrder.id, 'PICKING');
    });

    const updatedOrder = result.current.processedOrders.find(o => o.id === pendingOrder.id);
    expect(updatedOrder?.status).toBe('PICKING');
  });

  it('should calculate summary correctly', () => {
    const { result } = renderHook(() => useOrders());

    const orders = result.current.processedOrders;
    const pendingCount = orders.filter(o => o.status === 'PENDING').length;
    const pickingCount = orders.filter(o => o.status === 'PICKING').length;
    const doneCount = orders.filter(o => o.status === 'DONE').length;
    const itemsWaiting = orders
      .filter(o => o.status !== 'DONE')
      .reduce((sum, o) => sum + o.items, 0);

    expect(result.current.summary.total).toBe(orders.length);
    expect(result.current.summary.pending).toBe(pendingCount);
    expect(result.current.summary.picking).toBe(pickingCount);
    expect(result.current.summary.done).toBe(doneCount);
    expect(result.current.summary.itemsWaiting).toBe(itemsWaiting);
  });
});
