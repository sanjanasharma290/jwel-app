import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { lightTheme, darkTheme } from '../constants/colors';
import { getProductById } from '../data/products';
import { CustomButton } from '../components/CustomButton';
import { Header } from '../components/Header';

type RouteParams = {
  productId: string;
};

export const ProductDetailScreen = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const { productId } = (route.params as RouteParams) || {};
  const { isDarkMode, addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useApp();
  const theme = isDarkMode ? darkTheme : lightTheme;

  const product = getProductById(productId);
  const inWishlist = isInWishlist(productId);

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Header title="Product" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.errorContainer}>
          <Text style={[styles.errorText, { color: theme.textSecondary }]}>
            Product not found
          </Text>
        </View>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('Success', 'Product added to cart!', [
      { text: 'OK' },
      { text: 'View Cart', onPress: () => navigation.navigate('Cart' as any) },
    ]);
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(productId);
      Alert.alert('Removed', 'Product removed from wishlist');
    } else {
      addToWishlist(product);
      Alert.alert('Added', 'Product added to wishlist!');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header
        title="Product Details"
        showBack
        onBackPress={() => navigation.goBack()}
        rightIcon={inWishlist ? 'heart' : 'heart-outline'}
        onRightPress={handleWishlistToggle}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <View style={[styles.priceBadgeFloat, { 
            backgroundColor: theme.primary,
            shadowColor: theme.primary,
          }]}>
            <Text style={styles.priceBadgeText}>${product.price.toLocaleString()}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.headerSection}>
            <View style={{ flex: 1 }}>
              <View style={[styles.categoryTag, { backgroundColor: theme.primary + '20' }]}>
                <Text style={[styles.categoryTagText, { color: theme.primary }]}>{product.category}</Text>
              </View>
              <Text style={[styles.name, { color: theme.text }]}>{product.name}</Text>
              <Text style={[styles.category, { color: theme.textSecondary }]}>
                {product.material}
              </Text>
            </View>
          </View>

          <View style={[styles.infoSection, { backgroundColor: theme.card }]}>
            <View style={styles.infoRow}>
              <Ionicons name="diamond-outline" size={20} color={theme.primary} />
              <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Material:</Text>
              <Text style={[styles.infoValue, { color: theme.text }]}>{product.material}</Text>
            </View>
            {product.weight && (
              <View style={styles.infoRow}>
                <Ionicons name="scale-outline" size={20} color={theme.primary} />
                <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Weight:</Text>
                <Text style={[styles.infoValue, { color: theme.text }]}>{product.weight}</Text>
              </View>
            )}
          </View>

          <View style={styles.descriptionSection}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Description</Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
              {product.description}
            </Text>
          </View>

          <View style={styles.featuresSection}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Features</Text>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.success} />
              <Text style={[styles.featureText, { color: theme.text }]}>
                100% Authentic & Certified
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.success} />
              <Text style={[styles.featureText, { color: theme.text }]}>
                Free Shipping & Returns
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.success} />
              <Text style={[styles.featureText, { color: theme.text }]}>
                1 Year Warranty
              </Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color={theme.success} />
              <Text style={[styles.featureText, { color: theme.text }]}>
                Lifetime Exchange
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <CustomButton
          title="Add to Cart"
          onPress={handleAddToCart}
          style={styles.addButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 450,
    resizeMode: 'cover',
  },
  imageWrapper: {
    position: 'relative',
  },
  priceBadgeFloat: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  priceBadgeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    letterSpacing: 0.5,
  },
  content: {
    padding: 16,
  },
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  categoryTagText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  category: {
    fontSize: 15,
    fontWeight: '500',
  },

  infoSection: {
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  infoLabel: {
    fontSize: 14,
    marginLeft: 8,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  descriptionSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 14,
    letterSpacing: 0.3,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  featuresSection: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  featureText: {
    fontSize: 14,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addButton: {
    width: '100%',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
  },
});
