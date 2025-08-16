import { Company } from "./Company";
import { InvoiceItem } from "./InvoiceItem";

export class Invoice {
    id!: string;
    companies!: Company[];
    items!: InvoiceItem[];

    getTotalCantidad(): number {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
}
