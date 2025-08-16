import { Injectable } from "@angular/core";
import { invoiceData } from "../data/invoice-data";

@Injectable({
    providedIn: "root",
})

// export class InvoiceService {
//     private apiUrl = "http://localhost:3000/api"; 
//     constructor(private http: HttpClient) {}
//     getInvoice(): Observable<Invoice> {
//         console.log("InvoiceService: solicitando datos del backend...");
//         return this.http.get<Invoice>(`${this.apiUrl}/invoice`);
//     }
//     checkBackendHealth(): Observable<any> {
//         console.log(" InvoiceService: verificando salud del backend...");
//         return this.http.get(`${this.apiUrl}/health`);
//     }
// }


export class InvoiceService {
    constructor() {}

  getInvoice() {
    return invoiceData;
}
}