export interface Product {
  id: number;
  name: string;
  price: number;
  img?: string;
  desc?: string;
}
export interface ProductCreate {
  name: string;
  price: number;
  img?: File | null;
  desc?: string;
}
export interface ProductUpdate {
  id: number;
  name: string;
  price: number;
  desc?: string;
  img?: File | null;
  removeImg?: boolean;
}
export interface ProductSearch {
  page: number;
  limit: number;
  search: string;
}
