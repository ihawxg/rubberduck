import { useState, useCallback, useMemo, useEffect, useRef, MutableRefObject } from 'react';
import type { ProductFilters, SortOption } from '../types/filters';
import { SORT_OPTIONS } from '../constants/filters';
import { useDebounce } from './useDebounce';
import { lightHaptic } from '../utils/haptics';

interface ScrollableList {
  scrollToOffset: (params: { offset: number; animated?: boolean }) => void;
}

export function useProductFilters() {
  const [filters, setFilters] = useState<ProductFilters>({});
  const [searchInput, setSearchInput] = useState('');
  const listRef = useRef<ScrollableList | null>(null) as MutableRefObject<ScrollableList | null>;

  const debouncedSearchInput = useDebounce(searchInput, 300);

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      search: debouncedSearchInput.trim() || undefined,
    }));
  }, [debouncedSearchInput]);

  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    }, 100);
    return () => clearTimeout(timer);
  }, [filters]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.search) count++;
    if (filters.category) count++;
    if (filters.sortBy && filters.sortBy !== 'default') count++;
    return count;
  }, [filters]);

  const getChipLabel = useCallback(
    (chipId: string): string => {
      switch (chipId) {
        case 'search':
          return filters.search || 'Search';
        case 'category':
          return filters.category
            ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1)
            : 'Category';
        case 'sort':
          const sortOption = SORT_OPTIONS.find((o) => o.value === filters.sortBy);
          return sortOption?.value !== 'default' ? sortOption?.label || 'Sort' : 'Sort';
        default:
          return chipId;
      }
    },
    [filters]
  );

  const isChipActive = useCallback(
    (chipId: string): boolean => {
      switch (chipId) {
        case 'search':
          return !!filters.search;
        case 'category':
          return !!filters.category;
        case 'sort':
          return !!filters.sortBy && filters.sortBy !== 'default';
        default:
          return false;
      }
    },
    [filters]
  );

  const handleSelectCategory = useCallback((category: string | undefined) => {
    lightHaptic();
    setFilters((prev) => ({ ...prev, category }));
  }, []);

  const handleSelectSort = useCallback((sortBy: SortOption) => {
    lightHaptic();
    setFilters((prev) => ({ ...prev, sortBy: sortBy === 'default' ? undefined : sortBy }));
  }, []);

  const handleClearFilter = useCallback((chipId: string) => {
    lightHaptic();
    switch (chipId) {
      case 'search':
        setFilters((prev) => ({ ...prev, search: undefined }));
        setSearchInput('');
        break;
      case 'category':
        setFilters((prev) => ({ ...prev, category: undefined }));
        break;
      case 'sort':
        setFilters((prev) => ({ ...prev, sortBy: undefined }));
        break;
    }
  }, []);

  const handleClearAllFilters = useCallback(() => {
    lightHaptic();
    setFilters({});
    setSearchInput('');
  }, []);

  return {
    filters,
    setFilters,
    searchInput,
    setSearchInput,
    listRef,
    activeFiltersCount,
    getChipLabel,
    isChipActive,
    handleSelectCategory,
    handleSelectSort,
    handleClearFilter,
    handleClearAllFilters,
  };
}
