import { Invoice } from "../model/Invoice";

export const invoiceData: Invoice = {
    id: "001",
    companies: [{
        ruc: "1790123597001",
        name: "AMP",
        address: {
            city: "Ibarra",
            principalStreet: "Gorrion",
            secondaryStreet: "Colibri",
            code: "N-63",
        },
    }, {
        ruc: "1790123597001",
        name: "AMP",
        address: {
            city: "Ibarra",
            principalStreet: "Gorrion",
            secondaryStreet: "Colibri",
            code: "N-63",
        },
    }, {
        ruc: "1790123597001",
        name: "AMP",
        address: {
            city: "Ibarra",
            principalStreet: "Gorrion",
            secondaryStreet: "Colibri",
            code: "N-63",
        },
    }, {
        ruc: "1790123597001",
        name: "AMP",
        address: {
            city: "Ibarra",
            principalStreet: "Gorrion",
            secondaryStreet: "Colibri",
            code: "N-63",
        },
    }],
    getTotalCantidad() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    },
    items: [
        {
            id: 100,
            product: {
                id: 12,
                category: {
                    id: 1,
                    name: "Snack",
                },
                name: "Papas",
                price: 0.5,
                description: "Papas fritas sabor limón",
            },
            quantity: 10,
        },
        {
            id: 101,
            product: {
                id: 13,
                category: {
                    id: 2,
                    name: "Bebidas",
                },
                name: "Yogurt",
                price: 0.75,
                description: "Yogurt de fresa",
            },
            quantity: 5,
        },
        {
            id: 103,
            product: {
                id: 13,
                category: {
                    id: 1,
                    name: "Snack",
                },
                name: "Chifles",
                price: 0.5,
                description: "Snack",
            },
            quantity: 12,
        },
    ],
};
