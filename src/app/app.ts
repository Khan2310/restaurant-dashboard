import { Component, OnInit } from '@angular/core';
import { OrderList } from './components/order-list/order-list';
import { NgApexchartsModule } from 'ng-apexcharts';
import { OrderService } from './services/order.service';
import { ChartOptions, OrdersAnalyticsResponse } from './types/type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, OrderList, NgApexchartsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  title = 'Restaurant Dashboard';
  public chartOptions: ChartOptions = {
    series: [],
    chart: {
      type: 'bar',
      height: 350,
      toolbar: { show: false },
    },
    title: {
      text: 'Total Revenue Per Day',
      align: 'left',
      style: {
        fontSize: '18px',
        fontWeight: 'bold',
        color: '#1e293b',
      },
    },
    xaxis: { categories: [] },
    plotOptions: { bar: { borderRadius: 4, horizontal: false } },
    dataLabels: { enabled: false },
    colors: ['#1e5ea2'],
  };

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.getOrdersAnalyticsData();
  }

  getOrdersAnalyticsData() {
    this.orderService.getOrdersAnalytics().subscribe((response: OrdersAnalyticsResponse) => {
      this.chartOptions = {
        ...this.chartOptions,
        series: [
          {
            name: 'Total Revenue',
            data: response.dailyRevenue.map((item) => item.revenue),
          },
        ],
        xaxis: {
          ...this.chartOptions.xaxis,
          categories: response.dailyRevenue.map((item) => item.date),
        },
      };
    });
  }
}
