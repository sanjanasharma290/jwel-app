import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Animated,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { lightTheme, darkTheme } from '../constants/colors';
import { categories, products } from '../data/products';
import { CategoryBox } from '../components/CategoryBox';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';

const { width } = Dimensions.get('window');
const numColumns = 2;
const cardWidth = (width - 48) / numColumns;

type RootStackParamList = {
  Home: undefined;
  ProductList: { category: string };
  ProductDetail: { productId: string };
  Search: undefined;
};

export const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { isDarkMode, cart, wishlist } = useApp();
  const theme = isDarkMode ? darkTheme : lightTheme;
  const [searchQuery, setSearchQuery] = useState('');
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const featuredProducts = products.slice(0, 8);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header with Modern Design */}
      <View style={[styles.header, { 
        backgroundColor: isDarkMode ? '#1A1234' : '#FFFFFF',
        borderBottomColor: isDarkMode ? '#2D1B4E' : '#E9D5FF',
      }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.logoCircle, { backgroundColor: theme.primary }]}>
            <Text style={styles.logoText}>💎</Text>
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={[styles.appName, { color: theme.primary }]}>JewelShop</Text>
            <Text style={[styles.tagline, { color: theme.textSecondary }]}>Luxury Redefined</Text>
          </View>
        </View>
        <TouchableOpacity
          style={[styles.searchIconButton, { 
            backgroundColor: theme.primary + '15',
            borderColor: theme.primary + '30',
          }]}
          onPress={() => navigation.navigate('Search' as any)}
        >
          <Ionicons name="search" size={20} color={theme.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Search Bar */}
        <View style={styles.section}>
          {/* Hero Banner */}
          <View style={[styles.heroBanner, { 
            backgroundColor: isDarkMode ? '#1F1640' : theme.primary + '0D',
          }]}>
            <View style={styles.heroContent}>
              <Text style={styles.heroEmoji}>✨</Text>
              <Text style={[styles.heroTitle, { color: theme.text }]}>New Collection</Text>
              <Text style={[styles.heroSubtitle, { color: theme.textSecondary }]}>Discover our latest premium jewelry</Text>
              <TouchableOpacity 
                style={[styles.heroButton, { backgroundColor: theme.primary }]}
                onPress={() => navigation.navigate('ProductList', { category: 'All' })}
              >
                <Text style={styles.heroButtonText}>Shop Now</Text>
                <Ionicons name="arrow-forward" size={16} color="#000" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={() => navigation.navigate('Search' as any)}
            activeOpacity={0.8}
          >
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search jewelry..."
            />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <Animated.View style={[styles.section, { opacity: fadeAnim }]}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Categories</Text>
            <View style={[styles.divider, { backgroundColor: theme.primary }]} />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category) => (
              <CategoryBox
                key={category.id}
                category={category}
                onPress={() =>
                  navigation.navigate('ProductList', { category: category.name })
                }
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Featured Products */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Featured Items</Text>
            <View style={[styles.divider, { backgroundColor: theme.primary }]} />
          </View>
          <View style={styles.featuredBadge}>
            <Ionicons name="flame" size={16} color={theme.accent} />
            <Text style={[styles.featuredText, { color: theme.accent }]}>Trending Now</Text>
          </View>

          <TouchableOpacity 
            style={[styles.viewAllButton, { 
              backgroundColor: isDarkMode ? '#1F1640' : theme.primary + '15',
              borderColor: theme.primary + '40',
            }]}
            onPress={() => navigation.navigate('ProductList', { category: 'All' })}
          >
            <Text style={[styles.viewAllText, { color: theme.primary }]}>View All Collection</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.primary} />
          </TouchableOpacity>

          <View style={styles.productsGrid}>
            {featuredProducts.map((product) => (
              <View key={product.id} style={{ width: cardWidth }}>
                <ProductCard
                  product={product}
                  onPress={() =>
                    navigation.navigate('ProductDetail', { productId: product.id })
                  }
                />
              </View>
            ))}
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={[styles.statCard, { 
              backgroundColor: isDarkMode ? '#1F1640' : '#FFF',
              borderColor: theme.primary + '25',
            }]}
            activeOpacity={0.7}
          >
            <View style={[styles.statIconWrapper, { backgroundColor: theme.primary + '15' }]}>
              <Ionicons name="bag-handle" size={24} color={theme.primary} />
            </View>
            <View style={styles.statInfo}>
              <Text style={[styles.statNumber, { color: theme.primary }]}>{cart.length}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Cart Items</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.statCard, { 
              backgroundColor: isDarkMode ? '#1F1640' : '#FFF',
              borderColor: theme.accent + '25',
            }]}
            activeOpacity={0.7}
          >
            <View style={[styles.statIconWrapper, { backgroundColor: theme.accent + '15' }]}>
              <Ionicons name="heart" size={24} color={theme.accent} />
            </View>
            <View style={styles.statInfo}>
              <Text style={[styles.statNumber, { color: theme.accent }]}>{wishlist.length}</Text>
              <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Favorites</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Offer Banner */}
        <TouchableOpacity 
          style={[styles.offerBanner, { 
            backgroundColor: isDarkMode ? '#1F1640' : theme.accent + '0D',
            borderColor: theme.accent + '30',
          }]}
          activeOpacity={0.9}
        >
          <View style={styles.offerLeft}>
            <View style={[styles.offerIconCircle, { backgroundColor: theme.accent + '20' }]}>
              <Ionicons name="gift" size={28} color={theme.accent} />
            </View>
            <View>
              <Text style={[styles.offerTitle, { color: theme.text }]}>Special Offer</Text>
              <Text style={[styles.offerSubtitle, { color: theme.textSecondary }]}>Get 25% off on first order</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward-circle" size={28} color={theme.accent} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 22,
  },
  headerTextContainer: {
    justifyContent: 'center',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 11,
    marginTop: 2,
    fontStyle: 'italic',
    letterSpacing: 0.3,
  },
  searchIconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  heroBanner: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
  },
  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
  },
  heroButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000',
    letterSpacing: 0.5,
  },

  scrollContent: {
    paddingBottom: 24,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  divider: {
    width: 50,
    height: 3,
    borderRadius: 2,
    marginBottom: 4,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  featuredText: {
    fontSize: 13,
    fontWeight: '600',
  },
  viewAllButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 16,
    borderWidth: 1,
  },
  viewAllText: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoriesContainer: {
    paddingTop: 8,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    marginTop: 24,
    gap: 16,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    borderWidth: 1,
    gap: 12,
  },
  statIconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  offerBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    marginTop: 20,
    marginHorizontal: 16,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  offerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  offerIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  offerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  offerSubtitle: {
    fontSize: 12,
  },
});
