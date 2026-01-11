import type { SortOption } from '../types/filters';

export const FILTER_CHIPS = [
  { id: 'search', label: 'Search', icon: 'search-outline' as const },
  { id: 'category', label: 'Category', icon: 'grid-outline' as const },
  { id: 'sort', label: 'Sort', icon: 'swap-vertical-outline' as const },
] as const;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Best Rating' },
  { value: 'title-asc', label: 'Name: A-Z' },
];

export type FilterChipId = typeof FILTER_CHIPS[number]['id'];
