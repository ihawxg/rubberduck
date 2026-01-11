import { useState, useRef } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useProduct } from '../../../src/hooks/useProduct';
import { successHaptic } from '../../../src/utils/haptics';

import { ProductSkeleton } from '../../../src/components/product/ProductSkeleton';
import { SolidHeader, HEADER_HEIGHT } from '../../../src/components/product/SolidHeader';
import { ImageGalleryCard, ImagePosition, ImageGalleryCardRef } from '../../../src/components/product/ImageGalleryCard';
import { PriceActionsCard } from '../../../src/components/product/PriceActionsCard';
import { DescriptionCard } from '../../../src/components/product/DescriptionCard';
import { SpecsCard } from '../../../src/components/product/SpecsCard';
import { FloatingCartBar, CART_BAR_HEIGHT } from '../../../src/components/product/FloatingCartBar';
import { ImageZoomModal } from '../../../src/components/product/ImageZoomModal';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: product, isLoading } = useProduct(Number(id));
  const insets = useSafeAreaInsets();
  const galleryRef = useRef<ImageGalleryCardRef>(null);

  const [quantity, setQuantity] = useState(1);
  const [zoomModalVisible, setZoomModalVisible] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [sourcePosition, setSourcePosition] = useState<ImagePosition | null>(null);
  const [sourceImageUri, setSourceImageUri] = useState('');

  if (isLoading || !product) {
    return <ProductSkeleton />;
  }

  const images = product.images && product.images.length > 0
    ? product.images
    : [product.thumbnail];

  const handleImagePress = (index: number, position: ImagePosition, imageUri: string) => {
    setSelectedImageIndex(index);
    setSourcePosition(position);
    setSourceImageUri(imageUri);
    setZoomModalVisible(true);
  };

  const handleGalleryIndexChange = (index: number) => {
    galleryRef.current?.scrollToIndex(index);
  };

  const handleCloseZoom = () => {
    setZoomModalVisible(false);
    setTimeout(() => {
      setSourcePosition(null);
      setSourceImageUri('');
    }, 400);
  };

  const handleAddToCart = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    successHaptic();
  };

  const headerPadding = HEADER_HEIGHT + insets.top + 8;
  const footerPadding = CART_BAR_HEIGHT + insets.bottom + 20;

  return (
    <View style={styles.container}>
      <SolidHeader title={product.title} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerPadding,
            paddingBottom: footerPadding,
          }
        ]}
        showsVerticalScrollIndicator={false}
      >
        <ImageGalleryCard
          ref={galleryRef}
          images={images}
          onImagePress={handleImagePress}
          animationDelay={100}
        />

        <PriceActionsCard
          price={product.price}
          discountPercentage={product.discountPercentage}
          stock={product.stock}
          quantity={quantity}
          onQuantityChange={setQuantity}
          animationDelay={200}
        />

        <DescriptionCard
          description={product.description}
          animationDelay={300}
        />

        <SpecsCard
          sku={product.sku}
          weight={product.weight}
          warranty={product.warrantyInformation}
          shipping={product.shippingInformation}
          returnPolicy={product.returnPolicy}
          dimensions={product.dimensions}
          animationDelay={400}
        />
      </ScrollView>

      <FloatingCartBar
        price={product.price}
        discountPercentage={product.discountPercentage}
        quantity={quantity}
        stock={product.stock}
        onAddToCart={handleAddToCart}
      />

      <ImageZoomModal
        visible={zoomModalVisible}
        images={images}
        initialIndex={selectedImageIndex}
        sourcePosition={sourcePosition}
        sourceImageUri={sourceImageUri}
        onIndexChange={handleGalleryIndexChange}
        onClose={handleCloseZoom}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf9',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
