# 💎 JewelShop - Professional Jewelry Shopping App

A beautiful, feature-rich jewelry shopping mobile application built with React Native and Expo.

## ✨ Features

- **🏠 Home Screen** - Browse jewelry categories (Gold, Silver, Diamond, Bridal)
- **📱 Product Catalog** - View products with images, prices, and descriptions
- **🔍 Search** - Find products by name or category
- **❤️ Wishlist** - Save favorite items for later
- **🛒 Shopping Cart** - Add products to cart with AsyncStorage persistence
- **👤 Authentication** - Login/Signup functionality
- **👥 Profile** - User profile management
- **🌓 Theme Toggle** - Switch between light and dark modes
- **💾 Data Persistence** - Cart, wishlist, and user data saved locally
- **📲 Responsive Design** - Smooth, modern UI with native feel

## 🛠️ Tech Stack

- **React Native** - Cross-platform mobile development
- **Expo** - Development platform
- **React Navigation** - Navigation (Bottom Tabs + Stack)
- **Context API** - State management
- **AsyncStorage** - Local data persistence
- **TypeScript** - Type safety
- **Expo Vector Icons** - Icon library

## 📁 Project Structure

```
my-app/
├── App.tsx                      # Main app entry with providers
├── context/
│   └── AppContext.tsx          # Global state management
├── navigation/
│   └── AppNavigator.tsx        # Navigation setup
├── screens/
│   ├── HomeScreen.tsx          # Home with categories
│   ├── ProductListScreen.tsx   # Product listing
│   ├── ProductDetailScreen.tsx # Product details
│   ├── SearchScreen.tsx        # Search functionality
│   ├── CartScreen.tsx          # Shopping cart
│   ├── WishlistScreen.tsx      # Wishlist
│   ├── AuthScreen.tsx          # Login/Signup
│   └── ProfileScreen.tsx       # User profile
├── components/
│   ├── ProductCard.tsx         # Product display card
│   ├── CategoryBox.tsx         # Category selection
│   ├── CustomButton.tsx        # Reusable button
│   ├── SearchBar.tsx           # Search input
│   └── Header.tsx              # Screen header
├── data/
│   └── products.ts             # Dummy product data
└── constants/
    └── colors.ts               # Theme colors
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Expo Go** app on your mobile device
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd "c:\Users\sanja\OneDrive\Desktop\jwel\my-app"
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   npx expo start
   ```

4. **Run on your device**

   After running `npm start`, you'll see a QR code in the terminal:

   **For Android:**
   - Open the **Expo Go** app
   - Tap "Scan QR Code"
   - Scan the QR code from your terminal

   **For iOS:**
   - Open the **Camera** app
   - Point it at the QR code
   - Tap the notification to open in Expo Go

   **Alternative - Run in simulator/emulator:**
   - Press `a` - Run on Android emulator
   - Press `i` - Run on iOS simulator (Mac only)
   - Press `w` - Run in web browser

## 📱 How to Use the App

### First Time Setup
1. Launch the app - You'll see the Home screen
2. Browse categories or search for products
3. Tap any product to view details
4. Add products to wishlist or cart
5. Go to Profile → Login/Sign Up to create an account

### Shopping Flow
1. **Browse** - Explore categories (Gold, Silver, Diamond, Bridal)
2. **Search** - Use search bar to find specific items
3. **View Details** - Tap product cards to see full details
4. **Add to Cart** - Click "Add to Cart" on product detail page
5. **Wishlist** - Tap heart icon to save items
6. **Checkout** - View cart and proceed to checkout

### Features Usage

**Toggle Theme:**
- Go to Profile screen
- Tap the theme toggle to switch between light/dark mode

**Manage Cart:**
- View cart from bottom tab
- Remove items by tapping trash icon
- Clear entire cart from header icon

**Manage Wishlist:**
- Access from bottom tab
- Tap heart icon on products to add/remove
- Tap any item to view details

## 🎨 Customization

### Add More Products
Edit `data/products.ts` to add more products:
```typescript
{
  id: '17',
  name: 'Your Product Name',
  price: 1500,
  category: 'Gold',
  image: 'https://image-url.com/image.jpg',
  description: 'Product description',
  material: '22K Gold',
  weight: '20g',
}
```

### Change Theme Colors
Edit `constants/colors.ts`:
```typescript
export const lightTheme = {
  primary: '#D4AF37',  // Change gold color
  accent: '#FF69B4',   // Change accent color
  // ... other colors
};
```

### Add Categories
Edit `data/products.ts` categories array:
```typescript
export const categories = [
  { id: '5', name: 'Platinum', icon: '⚪', color: '#E5E4E2' },
  // Add more categories
];
```

## 🔧 Available Scripts

```bash
npm start          # Start Expo development server
npm run android    # Run on Android device/emulator
npm run ios        # Run on iOS simulator (Mac only)
npm run web        # Run in web browser
npm run lint       # Run ESLint
```

## 📦 Key Dependencies

- `@react-navigation/native` - Navigation framework
- `@react-navigation/bottom-tabs` - Bottom tab navigation
- `@react-navigation/native-stack` - Stack navigation
- `@react-native-async-storage/async-storage` - Local storage
- `@expo/vector-icons` - Icon library
- `expo` - Expo SDK
- `react-native` - React Native framework

## 🐛 Troubleshooting

**App doesn't start:**
```bash
# Clear cache and restart
npx expo start --clear
```

**Dependencies issue:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

**AsyncStorage not working:**
```bash
# Reinstall AsyncStorage
npm install @react-native-async-storage/async-storage
```

**Navigation errors:**
```bash
# Ensure all navigation packages are installed
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
```

## 📝 Notes

- All data is stored locally using AsyncStorage
- User authentication is simulated (no backend)
- Product images use placeholder URLs
- Cart and wishlist persist across app restarts
- Theme preference is saved locally

## 🎯 Future Enhancements

- Backend API integration
- Real payment gateway
- Order history
- Product reviews and ratings
- Push notifications
- Social sharing
- Image zoom functionality
- Filtering and advanced search

## 📄 License

This project is for educational purposes.

## 👨‍💻 Support

For issues or questions:
- Check the Expo documentation: https://docs.expo.dev/
- React Navigation docs: https://reactnavigation.org/

---

**Enjoy shopping at JewelShop! ✨💎**
