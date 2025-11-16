export interface Product {
  id: string;
  updatedAt: string;
  productName: string;
  category: string;
  price: number;
  status: string;
}

export type ProductList = Product[];
