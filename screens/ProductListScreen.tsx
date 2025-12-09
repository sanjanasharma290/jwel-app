import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { lightTheme, darkTheme } from '../constants/colors';
import { products, getProductsByCategory } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Header } from '../components/Header';

const { width } = Dimensions.get('window');
const numColumns = 2;

type RouteParams = {
  category: string;
};

export const ProductListScreen = () => {
  const route = useRoute();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { category } = (route.params as RouteParams) || { category: 'All' };
  const { isDarkMode } = useApp();
  const theme = isDarkMode ? darkTheme : lightTheme;

  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high'>('default');

  const displayedProducts = useMemo(() => {
    let filtered = category === 'All' ? products : getProductsByCategory(category);

    switch (sortBy) {
      case 'price-low':
        return [...filtered].sort((a, b) => a.price - b.price);
      case 'price-high':
        return [...filtered].sort((a, b) => b.price - a.price);
      default:
        return filtered;
    }
  }, [category, sortBy]);

  const renderProduct = ({ item }: { item: any }) => (
    <View style={{ width: (width - 48) / 2, paddingHorizontal: 4 }}>
      <ProductCard
        product={item}
        onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header
        title={category}
        showBack
        onBackPress={() => navigation.goBack()}
      />

      {/* Sort Options */}
      <View style={styles.sortContainer}>
        <Text style={[styles.sortLabel, { color: theme.textSecondary }]}>Sort by:</Text>
        <View style={styles.sortButtons}>
          <TouchableOpacity
            style={[
              styles.sortButton,
              sortBy === 'default' && { backgroundColor: theme.primary },
            ]}
            onPress={() => setSortBy('default')}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortBy === 'default' ? '#000' : theme.textSecondary },
              ]}
            >
              Default
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sortButton,
              sortBy === 'price-low' && { backgroundColor: theme.primary },
            ]}
            onPress={() => setSortBy('price-low')}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortBy === 'price-low' ? '#000' : theme.textSecondary },
              ]}
            >
              Price: Low
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sortButton,
              sortBy === 'price-high' && { backgroundColor: theme.primary },
            ]}
            onPress={() => setSortBy('price-high')}
          >
            <Text
              style={[
                styles.sortButtonText,
                { color: sortBy === 'price-high' ? '#000' : theme.textSecondary },
              ]}
            >
              Price: High
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={displayedProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No products found
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sortContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sortLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  sortButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
  },
});
