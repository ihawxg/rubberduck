import { View, ActivityIndicator, StyleSheet } from 'react-native';

type ListFooterProps = {
  isLoading: boolean;
};

export function ListFooter({ isLoading }: ListFooterProps) {
  if (!isLoading) return null;

  return (
    <View style={styles.container}>
      <ActivityIndicator size="small" color="#3b82f6" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});
