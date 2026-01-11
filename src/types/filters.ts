export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc';

export type ProductFilters = {
  search?: string;
  category?: string;
  sortBy?: SortOption;
};

export type ViewMode = 'list' | 'grid';

export type ActiveSheet = 'search' | 'category' | 'sort' | null;
