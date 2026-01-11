import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import {
  fetchProducts,
  fetchProductsByCategory,
  searchProducts,
  fetchCategories,
  PAGE_SIZE,
} from '../api/products';
import type { SortOption, ProductFilters } from '../api/products';
import type { ProductsResponse } from '../types/product';

export function useProducts(filters: ProductFilters = {}) {
  const { search = '', category, sortBy = 'default' } = filters;

  return useInfiniteQuery<ProductsResponse>({
    queryKey: ['products', search, category, sortBy],
    queryFn: ({ pageParam = 0 }) => {
      if (search.trim()) {
        return searchProducts(search, pageParam as number, sortBy);
      }
      if (category) {
        return fetchProductsByCategory(category, pageParam as number, sortBy);
      }
      return fetchProducts(pageParam as number, sortBy);
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextSkip = lastPage.skip + lastPage.limit;
      return nextSkip < lastPage.total ? nextSkip : undefined;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
    staleTime: 1000 * 60 * 30,
  });
}

export { PAGE_SIZE };
export type { SortOption, ProductFilters };
