# 📚 JewelShop - Code Reference Guide

## 🎯 Quick Overview

This document provides a quick reference to understand and modify the JewelShop app.

## 📋 Core Files Explained

### 1. **App.tsx** - Application Entry Point
```typescript
// Wraps app with providers and navigation
- AppProvider: Global state management
- NavigationContainer: React Navigation setup
- AppNavigator: Bottom tab navigation
```

### 2. **context/AppContext.tsx** - State Management
```typescript
// Manages global app state
States:
- cart: Shopping cart items
- wishlist: Saved favorite items
- user: Logged in user data
- isDarkMode: Theme preference

Functions:
- addToCart(), removeFromCart(), clearCart()
- addToWishlist(), removeFromWishlist()
- login(), signup(), logout()
- toggleTheme()
```

### 3. **navigation/AppNavigator.tsx** - Navigation Setup
```typescript
// Bottom tabs navigation with nested stacks
Tabs:
- Home (with nested ProductList, ProductDetail, Search)
- Cart (with nested ProductDetail)
- Wishlist (with nested ProductDetail)
- Profile (with nested Auth)
```

## 🎨 Component Reference

### ProductCard.tsx
Displays product with image, name, price, wishlist toggle
```typescript
Props: product, onPress
```

### CategoryBox.tsx
Category selection button with icon
```typescript
Props: category, onPress
```

### CustomButton.tsx
Reusable button with variants
```typescript
Props: title, onPress, variant, disabled, loading
Variants: 'primary' | 'secondary' | 'outline'
```

### SearchBar.tsx
Search input with clear button
```typescript
Props: value, onChangeText, placeholder, onClear
```

### Header.tsx
Screen header with back button and actions
```typescript
Props: title, showBack, onBackPress, rightIcon, onRightPress
```

## 📱 Screen Reference

### HomeScreen.tsx
**Purpose:** Main landing page
**Features:**
- Category carousel (horizontal scroll)
- Featured products grid (2 columns)
- Search bar
- Quick stats (cart/wishlist count)

**Navigation:**
- → ProductList (tap category)
- → ProductDetail (tap product)
- → Search (tap search bar)

### ProductListScreen.tsx
**Purpose:** Display products by category
**Features:**
- Sorting (Default, Price Low-High, Price High-Low)
- 2-column grid layout
- Category filtering

**Route Params:** `{ category: string }`

### ProductDetailScreen.tsx
**Purpose:** Show full product information
**Features:**
- Large product image
- Material & weight info
- Description
- Features list
- Add to cart button
- Wishlist toggle (header)

**Route Params:** `{ productId: string }`

### SearchScreen.tsx
**Purpose:** Search products
**Features:**
- Real-time search
- Results count
- 2-column grid results

### CartScreen.tsx
**Purpose:** Shopping cart management
**Features:**
- Cart item list with quantities
- Remove individual items
- Clear all cart
- Total calculation
- Checkout button

**Empty State:** "Start Shopping" button

### WishlistScreen.tsx
**Purpose:** Saved favorite items
**Features:**
- 2-column product grid
- Tap to view details

**Empty State:** Encourages saving items

### AuthScreen.tsx
**Purpose:** User authentication
**Features:**
- Login/Signup toggle
- Form validation
- Switch between modes

**Fields:**
- Login: Email, Password
- Signup: Name, Email, Password

### ProfileScreen.tsx
**Purpose:** User profile and settings
**Features:**
- User info display
- Theme toggle
- Account menu items
- Preferences
- Support links
- Logout button

**Not Logged In:** Shows login prompt

## 📊 Data Structure

### Product Interface
```typescript
{
  id: string;
  name: string;
  price: number;
  category: 'Gold' | 'Silver' | 'Diamond' | 'Bridal';
  image: string;
  description: string;
  material: string;
  weight?: string;
  quantity?: number; // Added when in cart
}
```

### User Interface
```typescript
{
  id: string;
  name: string;
  email: string;
}
```

### Category Interface
```typescript
{
  id: string;
  name: string;
  icon: string;
  color: string;
}
```

## 🎨 Theme System

### Light Theme Colors
- Background: `#FFFFFF`
- Primary (Gold): `#D4AF37`
- Secondary (Silver): `#C0C0C0`
- Accent (Pink): `#FF69B4`
- Text: `#000000`

### Dark Theme Colors
- Background: `#121212`
- Primary (Gold): `#D4AF37`
- Text: `#FFFFFF`

**Theme Toggle:** Profile screen → Theme toggle button

## 💾 AsyncStorage Keys

```typescript
'cart'      // Shopping cart items
'wishlist'  // Wishlist items
'user'      // User data
'theme'     // Theme preference (boolean)
```

## 🔄 Common Modifications

### Add New Product Category

**Step 1:** Update `data/products.ts`
```typescript
export const categories = [
  // Add new category
  { id: '5', name: 'Platinum', icon: '⚪', color: '#E5E4E2' },
];
```

**Step 2:** Add products with new category
```typescript
{
  id: '17',
  category: 'Platinum',
  // ... other fields
}
```

### Change Product Images

Edit `data/products.ts`, update `image` field with new URL:
```typescript
image: 'https://your-image-url.com/image.jpg'
```

**Recommended:** Use Unsplash for free images
- Format: `https://images.unsplash.com/photo-{id}?w=400`

### Modify Theme Colors

Edit `constants/colors.ts`:
```typescript
export const lightTheme = {
  primary: '#YOUR_COLOR',
  // ... other colors
};
```

### Add New Screen

**Step 1:** Create screen file in `screens/`
```typescript
export const NewScreen = () => {
  // Screen code
};
```

**Step 2:** Add to navigation (`navigation/AppNavigator.tsx`)
```typescript
<Stack.Screen name="NewScreen" component={NewScreen} />
```

**Step 3:** Navigate to it
```typescript
navigation.navigate('NewScreen');
```

## 🔧 Utility Functions

### From data/products.ts

```typescript
getProductsByCategory(category: string): Product[]
// Returns all products in a category

getProductById(id: string): Product | undefined
// Returns single product by ID

searchProducts(query: string): Product[]
// Search products by name/category/description
```

### From AppContext

```typescript
const { cart, addToCart, removeFromCart } = useApp();
// Access cart functionality

const { isDarkMode, toggleTheme } = useApp();
// Access theme

const { user, isAuthenticated, login, logout } = useApp();
// Access auth
```

## 🐛 Common Issues & Fixes

### Navigation Type Errors
Some screens have navigation type warnings. These are cosmetic and don't affect functionality.

**Workaround:** Using `as any` type assertion
```typescript
navigation.navigate('ScreenName' as any)
```

### AsyncStorage Not Persisting
Clear app data and restart:
```bash
npx expo start --clear
```

### Images Not Loading
- Check internet connection
- Verify image URLs are valid
- Use HTTPS URLs only

## 📝 Best Practices

1. **State Management:** Use Context API for global state, local state for component-specific
2. **Navigation:** Use typed navigation for better autocomplete
3. **Styling:** Keep styles at bottom of files
4. **Components:** Make reusable components in `components/`
5. **Data:** Keep dummy data in `data/` folder

## 🚀 Performance Tips

1. Use `FlatList` for long lists (already implemented)
2. Memoize expensive calculations with `useMemo`
3. Optimize images with proper sizes
4. Use `React.memo` for pure components
5. Implement virtualization for large lists

## 📱 Testing Checklist

- [ ] App launches without errors
- [ ] All tabs navigate correctly
- [ ] Products display in grid
- [ ] Search returns results
- [ ] Add to cart works
- [ ] Wishlist toggle works
- [ ] Cart persists on restart
- [ ] Theme toggle works
- [ ] Login/Signup works
- [ ] Navigation flows smoothly

---

**Happy Coding! 💎✨**
