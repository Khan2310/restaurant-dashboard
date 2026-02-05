import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './search-form.html',
  styleUrl: './search-form.css',
})
export class SearchForm implements OnInit {
  @Output() search = new EventEmitter<{
    orderId: string;
    startDate: string;
    endDate: string;
    status: string;
    paymentMethod: string;
  }>();

  myForm!: FormGroup;
  options = [
    { value: 'COMPLETED', label: 'Completed' },
    { value: 'PENDING', label: 'Pending' },
    { value: 'CANCELLED', label: 'Cancelled' },
    { value: 'REFUNDED', label: 'Refunded' },
  ];

  paymentOptions = [
    { value: 'CASH', label: 'Cash' },
    { value: 'CARD', label: 'Card' },
    { value: 'ONLINE', label: 'Online' },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.myForm = this.fb.group({
      orderId: [''],
      startDate: [''],
      endDate: [''],
      status: [''],
      paymentMethod: [''],
    });
  }

  onSubmit() {
    if (this.myForm.valid) {
      this.search.emit(this.myForm.value);
    }
  }

  onReset() {
    this.myForm.reset({
      orderId: '',
      startDate: '',
      endDate: '',
      status: '',
      paymentMethod: '',
    });

    this.search.emit(this.myForm.value);
  }
}
