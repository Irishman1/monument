import rawProducts from "@/data/products.json";
import type { CategoryId } from "./categories";

export type MaterialId = "black-granite" | "grey-granite" | "red-granite" | "white-marble" | "combined";
export type FormId = "vertical" | "horizontal" | "figured";

export interface ProductOption {
  value: string;
  labelRu: string;
  labelUa: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  categoryId: CategoryId;
  material: MaterialId;
  form: FormId;
  name: { ru: string; ua: string };
  description: { ru: string; ua: string };
  basePrice: number;
  heightOptions: ProductOption[];
  thicknessOptions: ProductOption[];
  includes: { ru: string[]; ua: string[] };
  images: string[];
  featured: boolean;
  createdAt: number;
}

export const products = rawProducts as Product[];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((p) => p.categoryId === categoryId);
}

export interface CatalogFilters {
  categories?: CategoryId[];
  materials?: MaterialId[];
  forms?: FormId[];
  priceMin?: number;
  priceMax?: number;
  sort?: "popular" | "price-asc" | "price-desc" | "new";
}

export function filterProducts(filters: CatalogFilters): Product[] {
  let result = [...products];
  if (filters.categories?.length) result = result.filter((p) => filters.categories!.includes(p.categoryId));
  if (filters.materials?.length) result = result.filter((p) => filters.materials!.includes(p.material));
  if (filters.forms?.length) result = result.filter((p) => filters.forms!.includes(p.form));
  if (filters.priceMin != null) result = result.filter((p) => p.basePrice >= filters.priceMin!);
  if (filters.priceMax != null) result = result.filter((p) => p.basePrice <= filters.priceMax!);

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.basePrice - b.basePrice);
      break;
    case "price-desc":
      result.sort((a, b) => b.basePrice - a.basePrice);
      break;
    case "new":
      result.sort((a, b) => b.createdAt - a.createdAt);
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return result;
}

export function getFeaturedProducts(limit = 8): Product[] {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getSimilarProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, limit);
}

export const priceRange = {
  min: Math.min(...products.map((p) => p.basePrice)),
  max: Math.max(...products.map((p) => p.basePrice)),
};
