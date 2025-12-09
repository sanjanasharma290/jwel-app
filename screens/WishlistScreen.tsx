import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { lightTheme, darkTheme } from '../constants/colors';
import { ProductCard } from '../components/ProductCard';
import { Header } from '../components/Header';

const { width } = Dimensions.get('window');
const numColumns = 2;

export const WishlistScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const { isDarkMode, wishlist } = useApp();
  const theme = isDarkMode ? darkTheme : lightTheme;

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
      <Header title="Wishlist" />

      {wishlist.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={80} color={theme.textSecondary} />
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            Your wishlist is empty
          </Text>
          <Text style={[styles.emptySubtext, { color: theme.textSecondary }]}>
            Save items you love for later
          </Text>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    marginTop: 16,
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 8,
  },
});
