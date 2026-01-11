import apiClient from '../lib/apiClient';
import type { Product, ProductsResponse } from '../types/product';

const PAGE_SIZE = 20;

export type SortOption =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'title-asc';

export type ProductFilters = {
  search?: string;
  category?: string;
  sortBy?: SortOption;
};

function getSortParams(sortBy: SortOption): { sortBy?: string; order?: string } {
  switch (sortBy) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' };
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' };
    case 'rating-desc':
      return { sortBy: 'rating', order: 'desc' };
    case 'title-asc':
      return { sortBy: 'title', order: 'asc' };
    default:
      return {};
  }
}

export async function fetchProducts(
  skip: number = 0,
  sortBy: SortOption = 'default'
): Promise<ProductsResponse> {
  const sortParams = getSortParams(sortBy);
  const response = await apiClient.get<ProductsResponse>('/products', {
    params: {
      limit: PAGE_SIZE,
      skip,
      ...sortParams,
    },
  });
  return response.data;
}

export async function fetchProductsByCategory(
  category: string,
  skip: number = 0,
  sortBy: SortOption = 'default'
): Promise<ProductsResponse> {
  const sortParams = getSortParams(sortBy);
  const response = await apiClient.get<ProductsResponse>(
    `/products/category/${encodeURIComponent(category)}`,
    {
      params: {
        limit: PAGE_SIZE,
        skip,
        ...sortParams,
      },
    }
  );
  return response.data;
}

export async function fetchProduct(id: number): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${id}`);
  return response.data;
}

export async function searchProducts(
  query: string,
  skip: number = 0,
  sortBy: SortOption = 'default'
): Promise<ProductsResponse> {
  const sortParams = getSortParams(sortBy);
  const response = await apiClient.get<ProductsResponse>('/products/search', {
    params: {
      q: query,
      limit: PAGE_SIZE,
      skip,
      ...sortParams,
    },
  });
  return response.data;
}

export async function fetchCategories(): Promise<string[]> {
  const response = await apiClient.get<string[]>('/products/category-list');
  return response.data;
}

export { PAGE_SIZE };
