import { Category } from "./Category";

export class Product {
    id!:number;
    category!: Category;
    name!:string;
    price!:number;
    description!:string;
}