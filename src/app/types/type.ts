import {
  ApexAxisChartSeries,
  ApexChart,
  ApexXAxis,
  ApexDataLabels,
  ApexPlotOptions,
  ApexTitleSubtitle,
} from 'ng-apexcharts';

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  totalPrice?: number;
}

export interface Customer {
  id: number;
  name: string;
}

export interface Order {
  orderId: string;
  orderDate: string | Date;
  status: string;
  paymentMethod: string;
  totalAmount: number;
  customer: Customer;
  items: OrderItem[];
}

export interface PaginationData {
  totalRecords: number;
  page: number;
  pageSize: number;
  totalPages: number;
  fromDate: string;
  toDate: string;
}

export interface OrdersResponse {
  success: boolean;
  message: string;
  meta: PaginationData;
  data: Order[];
}

export interface DailyRevenue {
  date: string;
  revenue: number;
}

export interface OrdersAnalyticsResponse {
  success: boolean;
  message: string;
  meta: PaginationData;
  data: Order[];
  dailyRevenue: DailyRevenue[];
}

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  title: ApexTitleSubtitle;
  xaxis: ApexXAxis;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  colors: string[];
};
