import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { lightTheme, darkTheme } from '../constants/colors';
import { CustomButton } from '../components/CustomButton';
import { Header } from '../components/Header';

export const ProfileScreen = () => {
  const navigation = useNavigation();
  const { isDarkMode, toggleTheme, user, logout, isAuthenticated } = useApp();
  const theme = isDarkMode ? darkTheme : lightTheme;

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: () => {
          logout();
          Alert.alert('Success', 'Logged out successfully');
        },
        style: 'destructive',
      },
    ]);
  };

  const MenuItem = ({
    icon,
    title,
    onPress,
    showArrow = true,
  }: {
    icon: string;
    title: string;
    onPress: () => void;
    showArrow?: boolean;
  }) => (
    <TouchableOpacity
      style={[styles.menuItem, { backgroundColor: theme.card, borderColor: theme.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuLeft}>
        <Ionicons name={icon as any} size={24} color={theme.primary} />
        <Text style={[styles.menuTitle, { color: theme.text }]}>{title}</Text>
      </View>
      {showArrow && <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Header title="Profile" />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {isAuthenticated ? (
          <>
            <View style={[styles.profileCard, { backgroundColor: theme.card }]}>
              <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
              <Text style={[styles.userName, { color: theme.text }]}>{user?.name}</Text>
              <Text style={[styles.userEmail, { color: theme.textSecondary }]}>
                {user?.email}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
                ACCOUNT
              </Text>
              <MenuItem icon="person-outline" title="Edit Profile" onPress={() => {}} />
              <MenuItem icon="location-outline" title="Addresses" onPress={() => {}} />
              <MenuItem icon="card-outline" title="Payment Methods" onPress={() => {}} />
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
                PREFERENCES
              </Text>
              <TouchableOpacity
                style={[styles.menuItem, { backgroundColor: theme.card, borderColor: theme.border }]}
                onPress={toggleTheme}
                activeOpacity={0.7}
              >
                <View style={styles.menuLeft}>
                  <Ionicons
                    name={isDarkMode ? 'moon' : 'sunny'}
                    size={24}
                    color={theme.primary}
                  />
                  <Text style={[styles.menuTitle, { color: theme.text }]}>
                    {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                  </Text>
                </View>
                <View
                  style={[
                    styles.toggle,
                    { backgroundColor: isDarkMode ? theme.primary : theme.border },
                  ]}
                >
                  <View
                    style={[
                      styles.toggleButton,
                      isDarkMode && styles.toggleButtonActive,
                    ]}
                  />
                </View>
              </TouchableOpacity>
              <MenuItem icon="notifications-outline" title="Notifications" onPress={() => {}} />
              <MenuItem icon="language-outline" title="Language" onPress={() => {}} />
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
                SUPPORT
              </Text>
              <MenuItem icon="help-circle-outline" title="Help Center" onPress={() => {}} />
              <MenuItem icon="chatbubble-outline" title="Contact Us" onPress={() => {}} />
              <MenuItem icon="document-text-outline" title="Terms & Conditions" onPress={() => {}} />
              <MenuItem icon="shield-outline" title="Privacy Policy" onPress={() => {}} />
            </View>

            <CustomButton
              title="Logout"
              onPress={handleLogout}
              variant="outline"
              style={styles.logoutButton}
            />
          </>
        ) : (
          <View style={styles.authPrompt}>
            <Ionicons name="person-circle-outline" size={100} color={theme.textSecondary} />
            <Text style={[styles.authTitle, { color: theme.text }]}>
              Login to Your Account
            </Text>
            <Text style={[styles.authSubtitle, { color: theme.textSecondary }]}>
              Access your wishlist, orders, and more
            </Text>
            <CustomButton
              title="Login / Sign Up"
              onPress={() => navigation.navigate('Auth' as any)}
              style={styles.authButton}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  profileCard: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 12,
    marginBottom: 24,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuTitle: {
    fontSize: 16,
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    padding: 2,
    justifyContent: 'center',
  },
  toggleButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
  },
  toggleButtonActive: {
    alignSelf: 'flex-end',
  },
  logoutButton: {
    marginTop: 16,
  },
  authPrompt: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  authTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 32,
  },
  authButton: {
    minWidth: 200,
  },
});
