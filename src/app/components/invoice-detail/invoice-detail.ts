import { Component, Input, ViewEncapsulation } from '@angular/core';
import { InvoiceItem } from '../../model/InvoiceItem';
import { InvoiceItemView } from '../invoice-item/invoice-item';

@Component({
  selector: 'invoice-detail',
  imports: [InvoiceItemView],
  templateUrl: './invoice-detail.html',
  styleUrls: ['./invoice-detail.css'],
  encapsulation: ViewEncapsulation.None,
})
export class InvoiceDetail {
  @Input()items!: InvoiceItem[];
}
