import { useState, useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  FlatList,
  Pressable,
  ViewToken,
} from 'react-native';
import { Image } from 'expo-image';
import Animated, { FadeInDown, Easing } from 'react-native-reanimated';
import { lightHaptic } from '../../utils/haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_MARGIN = 16;
const IMAGE_WIDTH = SCREEN_WIDTH - CARD_MARGIN * 2;
const IMAGE_HEIGHT = IMAGE_WIDTH;

export type ImagePosition = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type ImageGalleryCardProps = {
  images: string[];
  onImagePress: (index: number, position: ImagePosition, imageUri: string) => void;
  animationDelay?: number;
};

export type ImageGalleryCardRef = {
  scrollToIndex: (index: number) => void;
};

function PaginationDots({ total, activeIndex }: { total: number; activeIndex: number }) {
  return (
    <View style={styles.pagination}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <View
            key={index}
            style={[
              styles.dot,
              isActive && styles.dotActive,
            ]}
          />
        );
      })}
    </View>
  );
}

export const ImageGalleryCard = forwardRef<ImageGalleryCardRef, ImageGalleryCardProps>(({
  images,
  onImagePress,
  animationDelay = 100,
}, ref) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const imageRefs = useRef<Map<number, View>>(new Map());

  useImperativeHandle(ref, () => ({
    scrollToIndex: (index: number) => {
      if (flatListRef.current && index >= 0 && index < images.length) {
        flatListRef.current.scrollToIndex({ index, animated: false });
        setActiveIndex(index);
      }
    },
  }), [images.length]);

  const imageList = images.length > 0 ? images : [''];

  const onViewableItemsChanged = useCallback(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        const newIndex = viewableItems[0].index;
        if (newIndex !== activeIndex) {
          setActiveIndex(newIndex);
          lightHaptic();
        }
      }
    },
    [activeIndex]
  );

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const handleImagePress = useCallback((index: number, imageUri: string) => {
    const imageView = imageRefs.current.get(index);
    if (imageView) {
      imageView.measureInWindow((x, y, width, height) => {
        lightHaptic();
        onImagePress(index, { x, y, width, height }, imageUri);
      });
    } else {
      lightHaptic();
      onImagePress(index, { x: CARD_MARGIN, y: 150, width: IMAGE_WIDTH, height: IMAGE_HEIGHT }, imageUri);
    }
  }, [onImagePress]);

  const renderItem = useCallback(
    ({ item, index }: { item: string; index: number }) => (
      <Pressable
        onPress={() => handleImagePress(index, item)}
        style={styles.imageWrapper}
      >
        <View
          ref={(ref) => {
            if (ref) imageRefs.current.set(index, ref);
          }}
          style={styles.imageInner}
        >
          <Image
            source={{ uri: item }}
            style={styles.image}
            contentFit="cover"
            transition={300}
          />
        </View>
      </Pressable>
    ),
    [handleImagePress]
  );

  return (
    <Animated.View
      entering={FadeInDown.delay(animationDelay).duration(500).easing(Easing.out(Easing.cubic))}
      style={styles.card}
    >
      <View style={styles.cardInner}>
        <View style={styles.carouselContainer}>
          <FlatList
            ref={flatListRef}
            data={imageList}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
            viewabilityConfig={viewabilityConfig}
            decelerationRate="fast"
            snapToInterval={IMAGE_WIDTH}
            snapToAlignment="center"
            getItemLayout={(_, index) => ({
              length: IMAGE_WIDTH,
              offset: IMAGE_WIDTH * index,
              index,
            })}
          />
        </View>

        {imageList.length > 1 && (
          <PaginationDots total={imageList.length} activeIndex={activeIndex} />
        )}
      </View>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginHorizontal: CARD_MARGIN,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  cardInner: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  carouselContainer: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
    overflow: 'hidden',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  imageWrapper: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
  },
  imageInner: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e5e7eb',
  },
  dotActive: {
    width: 24,
    backgroundColor: '#3b82f6',
  },
});
