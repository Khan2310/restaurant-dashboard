import { Component, Input, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { Order } from '../../types/type';
import { getStatusClass, getTotalAmount } from '../../utils/utils';

@Component({
  selector: 'app-order-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails {
  activeModal = inject(NgbActiveModal);
  totalAmount: number = 0;
  getStatusClass = getStatusClass;

  //Order Data
  @Input() order: Order | undefined;

  ngOnInit() {
    if (this.order) {
      this.totalAmount = getTotalAmount(this.order);
    }
  }
}
