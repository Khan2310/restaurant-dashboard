import { Order } from '../types/type';

export const getTotalAmount = (order: Order): number => {
  return order.items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
};

export const getStatusClass = (status: string | undefined): string => {
  switch (status?.toLowerCase()) {
    case 'pending':
      return 'status-pending';
    case 'completed':
      return 'status-completed';
    case 'cancelled':
      return 'status-cancelled';
    case 'refunded':
      return 'status-refunded';
    default:
      return 'status-default';
  }
};

export const getPaymentClass = (paymentMethod: string | undefined): string => {
  switch (paymentMethod?.toLowerCase()) {
    case 'online':
      return 'payment-online';
    case 'cash':
      return 'payment-cash';
    case 'card':
      return 'payment-card';
    default:
      return 'payment-default';
  }
};
