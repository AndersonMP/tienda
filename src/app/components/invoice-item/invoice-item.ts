import { Component, Input, ViewEncapsulation } from '@angular/core';
import { InvoiceItem } from '../../model/InvoiceItem';

@Component({
  selector: 'tr [invoice-item]',
  standalone: true,
  templateUrl: './invoice-item.html',
})
export class InvoiceItemView {
  @Input()item!: InvoiceItem;
}
