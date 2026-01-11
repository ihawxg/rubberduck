import { Easing } from 'react-native-reanimated';

export const DURATIONS = {
  instant: 100,
  fast: 200,
  normal: 300,
  slow: 400,
  verySlow: 500,
  entrance: 400,
  exit: 300,
} as const;

export const EASINGS = {
  easeOut: Easing.out(Easing.cubic),
  easeIn: Easing.in(Easing.cubic),
  easeInOut: Easing.inOut(Easing.cubic),
  bounce: Easing.bezier(0.175, 0.885, 0.32, 1.275),
  elastic: Easing.elastic(1),
  sharp: Easing.bezier(0.4, 0, 0.2, 1),
} as const;

export const THRESHOLDS = {
  scrollToTop: 100,
  dismissGesture: 150,
  fabCollapse: 5,
  minZoomScale: 1,
  maxZoomScale: 2.5,
} as const;

export const DELAYS = {
  stagger: 50,
  staggerLong: 100,
  afterMount: 100,
  afterTransition: 300,
} as const;

export const SPRING_CONFIGS = {
  gentle: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
  snappy: {
    damping: 20,
    stiffness: 300,
    mass: 0.8,
  },
  bouncy: {
    damping: 10,
    stiffness: 180,
    mass: 1,
  },
} as const;

export const LAYOUT = {
  fabSize: 56,
  fabRadius: 28,
  filterPillExpandedWidth: 180,
  filterPillCollapsedWidth: 56,
  filterPillHeight: 56,
  headerHeight: 56,
  headerWithChips: 110,
  cardMargin: 16,
  sheetSnapSmall: '50%',
  sheetSnapMedium: '70%',
  sheetSnapLarge: '90%',
} as const;

export const CONFETTI_CONFIG = {
  particleCount: 50,
  colors: [
    '#3b82f6',
    '#10b981',
    '#f97316',
    '#ef4444',
    '#8b5cf6',
    '#ec4899',
    '#f59e0b',
    '#06b6d4',
  ],
  startY: -100,
  duration: 1200,
  spread: 0.8,
} as const;
