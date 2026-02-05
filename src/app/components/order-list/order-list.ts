import {
  Component,
  OnInit,
  AfterViewInit,
  ChangeDetectorRef,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { OrderService } from '../../services/order.service';
import { SearchForm } from '../search-form/search-form';
import { Order, OrdersResponse } from '../../types/type';
import { OrderDetails } from '../order-details/order-details';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { getPaymentClass, getStatusClass, getTotalAmount } from '../../utils/utils';

@Component({
  selector: 'app-order-list',
  imports: [CommonModule, NgxDatatableModule, SearchForm],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css',
})
export class OrderList implements OnInit, AfterViewInit {
  orders: Order[] = [];
  rows: Order[] = [];
  columns: any[] = [];
  getTotalAmount = getTotalAmount;
  getStatusClass = getStatusClass;
  getPaymentClass = getPaymentClass;

  // Pagination properties
  currentPage = 0;
  pageSize = 10;
  totalElements = 0;

  @ViewChild('headerTemplate', { static: true }) headerTemplate!: TemplateRef<any>;
  @ViewChild('statusTemplate', { static: true }) statusTemplate!: TemplateRef<any>;
  @ViewChild('paymentTemplate', { static: true }) paymentTemplate!: TemplateRef<any>;
  @ViewChild('dateTemplate', { static: true }) dateTemplate!: TemplateRef<any>;
  @ViewChild('currencyTemplate', { static: true }) currencyTemplate!: TemplateRef<any>;
  @ViewChild('serialTemplate', { static: true }) serialTemplate!: TemplateRef<any>;

  constructor(
    private orderService: OrderService,
    private cdr: ChangeDetectorRef,
    private modalService: NgbModal,
  ) {}

  ngOnInit(): void {
    this.prepareDatatable();
  }

  ngAfterViewInit(): void {
    this.pageSize = 10;
    this.getOrdersList();
  }

  getOrdersList(filters?: {
    orderId: string;
    startDate: string;
    endDate: string;
    status: string;
    paymentMethod: string;
  }) {
    const filterParams = {
      orderId: filters?.orderId || undefined,
      startDate: filters?.startDate ? new Date(filters.startDate) : undefined,
      endDate: filters?.endDate ? new Date(filters.endDate) : undefined,
      status: filters?.status || undefined,
      paymentMethod: filters?.paymentMethod || undefined,
    };
    // console.log('Check filter-param data', filterParams);

    this.orderService.getOrders(filterParams).subscribe((response: OrdersResponse) => {
      // console.log('Check response:', response);

      this.rows = response.data || [];
      this.totalElements = response.meta?.totalRecords || 0;
      this.pageSize = 10;

      // Change detection
      this.cdr.detectChanges();
    });
  }

  onSearch(filters: {
    orderId: string;
    startDate: string;
    endDate: string;
    status: string;
    paymentMethod: string;
  }) {
    this.getOrdersList(filters);
  }

  onPageChange(event: any) {
    this.currentPage = event.offset;
  }

  goToPreviousPage() {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  goToNextPage() {
    const maxPage = Math.ceil(this.rows.length / this.pageSize) - 1;
    if (this.currentPage < maxPage) {
      this.currentPage++;
    }
  }

  get totalPages(): number {
    return Math.ceil(this.rows.length / this.pageSize);
  }

  prepareDatatable() {
    this.columns = [
      {
        name: 'No.',
        flexGrow: 0.3,
        sortable: false,
        headerTemplate: this.headerTemplate,
        cellTemplate: this.serialTemplate,
      },
      { prop: 'orderId', name: 'Order ID', flexGrow: 1, headerTemplate: this.headerTemplate },
      {
        prop: 'orderDate',
        name: 'Date',
        flexGrow: 1.2,
        headerTemplate: this.headerTemplate,
        cellTemplate: this.dateTemplate,
      },
      {
        prop: 'status',
        name: 'Status',
        flexGrow: 0.8,
        headerTemplate: this.headerTemplate,
        cellTemplate: this.statusTemplate,
      },
      {
        prop: 'paymentMethod',
        name: 'Payment',
        flexGrow: 1,
        headerTemplate: this.headerTemplate,
        cellTemplate: this.paymentTemplate,
      },
      {
        prop: 'totalAmount',
        name: 'Total',
        flexGrow: 0.6,
        headerTemplate: this.headerTemplate,
        cellTemplate: this.currencyTemplate,
      },
    ];
  }

  onActivate(event: any) {
    if (event.type === 'click') {
      const selectedOrder: Order = event.row;

      const modalRef = this.modalService.open(OrderDetails, { size: 'lg', centered: true });
      modalRef.componentInstance.order = selectedOrder;
    }
  }
}
