import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { OrdersAnalyticsResponse, OrdersResponse } from '../types/type';
import { getTotalAmount } from '../utils/utils';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private ordersUrl = 'data/mockdata.json';

  constructor(private http: HttpClient) {}

  getOrders(filters?: {
    orderId?: string;
    startDate?: Date;
    endDate?: Date;
    status?: string;
    paymentMethod?: string;
  }): Observable<OrdersResponse> {
    return this.http.get<OrdersResponse>(this.ordersUrl).pipe(
      map((response) => {
        // formatting data
        const processedData = response.data.map((order) => ({
          ...order,
          orderDate: new Date(order.orderDate),
          status: order.status.toLowerCase(),
          paymentMethod: order.paymentMethod.toLowerCase(),
          items: order.items.map((item) => ({
            ...item,
            totalPrice: item.quantity * item.price,
          })),
        }));

        // Filtering Data
        const filteredData = processedData.filter((order) => {
          let matchesDate = true;
          let matchesStatus = true;
          let matchesOrderId = true;
          let matchesPaymentMethod = true;

          // Date Range Filter
          if (filters?.startDate && filters?.endDate) {
            const startLimit = new Date(filters.startDate);
            const endLimit = new Date(filters.endDate);

            startLimit.setHours(0, 0, 0, 0);
            endLimit.setHours(23, 59, 59, 999);

            const comparisonDate = new Date(order.orderDate);
            comparisonDate.setHours(0, 0, 0, 0);

            matchesDate = comparisonDate >= startLimit && comparisonDate <= endLimit;
          }

          // Status Filter
          if (filters?.status) {
            matchesStatus = order.status === filters.status.toLowerCase();
          }

          // Payment Method Filter
          if (filters?.paymentMethod) {
            matchesPaymentMethod = order.paymentMethod === filters.paymentMethod.toLowerCase();
          }

          // Order ID Filter
          if (filters?.orderId) {
            matchesOrderId = order.orderId.toLowerCase().includes(filters.orderId.toLowerCase());
          }

          return matchesDate && matchesStatus && matchesOrderId && matchesPaymentMethod;
        });

        return { ...response, data: filteredData };
      }),
    );
  }

  getOrdersAnalytics(): Observable<OrdersAnalyticsResponse> {
    return this.http.get<OrdersResponse>(this.ordersUrl).pipe(
      map((response) => {
        const processedOrders = response.data.map((order) => ({
          ...order,
          orderDate: order.orderDate,
          status: order.status.toLowerCase(),
          paymentMethod: order.paymentMethod.toLowerCase(),
          items: order.items.map((item) => ({
            ...item,
            totalPrice: item.quantity * item.price,
          })),
        }));

        // Filter Completed orders
        const completedOrders = processedOrders.filter(
          (order) => order.status.toLowerCase() === 'completed',
        );

        // Calculate Revenue Per Day
        const revenueMap: { [key: string]: number } = {};

        completedOrders.forEach((order) => {
          const date = order.orderDate; // "2025-01-01"
          if (!revenueMap[date as string]) {
            revenueMap[date as string] = 0;
          }
          revenueMap[date as string] += getTotalAmount(order);
        });

        // Data Sort in Descending
        const dailyRevenue = Object.keys(revenueMap)
          .map((date) => ({
            date: date,
            revenue: parseFloat(revenueMap[date].toFixed(2)),
          }))
          .sort((a, b) => b.revenue - a.revenue);

        return {
          ...response,
          data: processedOrders,
          dailyRevenue: dailyRevenue,
        };
      }),
    );
  }
}
