import { useState, useMemo, useCallback, useRef } from 'react';
import { View, TextInput, RefreshControl, StyleSheet } from 'react-native';
import { FlashList, FlashListRef } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

import { useProducts, useCategories } from '../../src/hooks/useProducts';
import { useProductFilters } from '../../src/hooks/useProductFilters';
import { useListAnimations } from '../../src/hooks/useListAnimations';
import { useAuthStore } from '../../src/stores/authStore';
import { lightHaptic } from '../../src/utils/haptics';
import { SORT_OPTIONS } from '../../src/constants/filters';
import type { Product } from '../../src/types/product';
import type { ViewMode, SortOption } from '../../src/types/filters';
import {
  ProductCard,
  ProductGridCard,
  ProductSkeleton,
  ProductsHeader,
  FilterChips,
  SearchBar,
  FilterSheet,
  AllFiltersSheet,
  FloatingActions,
  EmptyState,
  ListFooter,
} from '../../src/components/products';
import { LogoutConfirmModal } from '../../src/components/LogoutConfirmModal';

export default function ProductsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const logout = useAuthStore((s) => s.logout);

  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const {
    filters,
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
  } = useProductFilters();

  const {
    handleScroll,
    enterSearchMode,
    exitSearchMode,
    scrollTopAnimatedStyle,
    filterPillAnimatedStyle,
    filterPillTextAnimatedStyle,
    headerRowAnimatedStyle,
    chipsAnimatedStyle,
    searchBarAnimatedStyle,
  } = useListAnimations();

  const searchInputRef = useRef<TextInput>(null);
  const categorySheetRef = useRef<BottomSheetModal>(null);
  const sortSheetRef = useRef<BottomSheetModal>(null);
  const allFiltersSheetRef = useRef<BottomSheetModal>(null);

  const { data: categories } = useCategories();
  const {
    data,
    isLoading,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useProducts(filters);

  const products = useMemo(() => {
    return data?.pages.flatMap((page) => page.products) ?? [];
  }, [data]);

  const handleProductPress = useCallback(
    (id: number) => {
      lightHaptic();
      router.push(`/product/${id}`);
    },
    [router]
  );

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleLogout = useCallback(() => {
    lightHaptic();
    setShowLogoutModal(true);
  }, []);

  const handleConfirmLogout = useCallback(() => {
    setShowLogoutModal(false);
    logout();
  }, [logout]);

  const handleCancelLogout = useCallback(() => {
    setShowLogoutModal(false);
  }, []);

  const toggleViewMode = useCallback(() => {
    lightHaptic();
    setViewMode((prev) => (prev === 'list' ? 'grid' : 'list'));
  }, []);

  const handleScrollToTop = useCallback(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, [listRef]);

  const handleEnterSearchMode = useCallback(() => {
    lightHaptic();
    setIsSearchMode(true);
    setSearchInput(filters.search || '');
    enterSearchMode();
    setTimeout(() => searchInputRef.current?.focus(), 100);
  }, [filters.search, setSearchInput, enterSearchMode]);

  const handleExitSearchMode = useCallback(() => {
    lightHaptic();
    searchInputRef.current?.blur();
    exitSearchMode();
    setTimeout(() => setIsSearchMode(false), 250);
  }, [exitSearchMode]);

  const handleChipPress = useCallback(
    (chipId: string) => {
      if (chipId === 'search') {
        handleEnterSearchMode();
      } else {
        lightHaptic();
        switch (chipId) {
          case 'category':
            categorySheetRef.current?.present();
            break;
          case 'sort':
            sortSheetRef.current?.present();
            break;
        }
      }
    },
    [handleEnterSearchMode]
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Product; index: number }) => {
      if (viewMode === 'grid') {
        return (
          <ProductGridCard
            product={item}
            index={index}
            onPress={() => handleProductPress(item.id)}
          />
        );
      }
      return (
        <ProductCard
          product={item}
          index={index}
          onPress={() => handleProductPress(item.id)}
        />
      );
    },
    [viewMode, handleProductPress]
  );

  const listContentStyle = useMemo(
    () => ({
      paddingTop: 12,
      paddingBottom: insets.bottom + 80,
      paddingHorizontal: 16,
    }),
    [insets.bottom]
  );

  const categoryOptions = useMemo(() => {
    const opts: { value: string | undefined; label: string }[] = [
      { value: undefined, label: 'All Categories' },
    ];
    categories?.forEach((cat) => {
      opts.push({ value: cat, label: cat.charAt(0).toUpperCase() + cat.slice(1) });
    });
    return opts;
  }, [categories]);

  const sortOptions = useMemo(() => {
    return SORT_OPTIONS.map((opt) => ({
      value: opt.value,
      label: opt.label,
    }));
  }, []);

  return (
    <View style={styles.container}>
      <View style={[styles.headerChipsContainer, { paddingTop: insets.top + 8 }]}>
        <ProductsHeader
          viewMode={viewMode}
          onViewModeToggle={toggleViewMode}
          onLogout={handleLogout}
          animatedStyle={headerRowAnimatedStyle}
        />

        <View style={styles.chipsSearchContainer}>
          <FilterChips
            getChipLabel={getChipLabel}
            isChipActive={isChipActive}
            activeFiltersCount={activeFiltersCount}
            onChipPress={handleChipPress}
            onClearFilter={handleClearFilter}
            onClearAll={handleClearAllFilters}
            animatedStyle={chipsAnimatedStyle}
            pointerEvents={isSearchMode ? 'none' : 'auto'}
          />

          <SearchBar
            value={searchInput}
            onChangeText={setSearchInput}
            onBack={handleExitSearchMode}
            onClear={() => setSearchInput('')}
            inputRef={searchInputRef}
            animatedStyle={searchBarAnimatedStyle}
            pointerEvents={isSearchMode ? 'auto' : 'none'}
          />
        </View>
      </View>

      <View style={styles.listContainer}>
        <FlashList<Product>
          ref={listRef as unknown as React.RefObject<FlashListRef<Product>>}
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          numColumns={viewMode === 'grid' ? 2 : 1}
          key={viewMode}
          contentContainerStyle={listContentStyle}
          showsVerticalScrollIndicator={false}
          keyboardDismissMode="on-drag"
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.5}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              tintColor="#3b82f6"
              colors={['#3b82f6']}
            />
          }
          ListFooterComponent={<ListFooter isLoading={isFetchingNextPage} />}
          ListEmptyComponent={
            isLoading ? (
              <ProductSkeleton viewMode={viewMode} count={5} />
            ) : (
              <EmptyState
                icon="search"
                title="No products found"
                subtitle="Try adjusting your filters"
              />
            )
          }
        />
      </View>

      <FloatingActions
        bottomInset={insets.bottom}
        activeFiltersCount={activeFiltersCount}
        onScrollToTop={handleScrollToTop}
        onOpenFilters={() => {
          lightHaptic();
          allFiltersSheetRef.current?.present();
        }}
        scrollTopAnimatedStyle={scrollTopAnimatedStyle}
        filterPillAnimatedStyle={filterPillAnimatedStyle}
        filterPillTextAnimatedStyle={filterPillTextAnimatedStyle}
      />

      <FilterSheet
        ref={categorySheetRef}
        title="Category"
        options={categoryOptions}
        selectedValue={filters.category}
        onSelect={(value) => handleSelectCategory(value as string | undefined)}
        onDismiss={() => categorySheetRef.current?.dismiss()}
      />

      <FilterSheet
        ref={sortSheetRef}
        title="Sort By"
        options={sortOptions}
        selectedValue={filters.sortBy || 'default'}
        onSelect={(value) => handleSelectSort((value || 'default') as SortOption)}
        onDismiss={() => sortSheetRef.current?.dismiss()}
      />

      <AllFiltersSheet
        ref={allFiltersSheetRef}
        filters={filters}
        activeFiltersCount={activeFiltersCount}
        onOpenCategory={() => categorySheetRef.current?.present()}
        onOpenSort={() => sortSheetRef.current?.present()}
        onClearAll={handleClearAllFilters}
        onDismiss={() => allFiltersSheetRef.current?.dismiss()}
      />

      <LogoutConfirmModal
        visible={showLogoutModal}
        onConfirm={handleConfirmLogout}
        onCancel={handleCancelLogout}
      />
    </View>
  );
}

const CHIPS_CONTAINER_HEIGHT = 44;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  headerChipsContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  chipsSearchContainer: {
    height: CHIPS_CONTAINER_HEIGHT,
    position: 'relative',
  },
  listContainer: {
    flex: 1,
  },
});
