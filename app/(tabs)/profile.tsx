// Custom Header Component
function CustomHeader() {
  return (
    <View style={styles.customHeader}>
      <Ionicons name="person-circle" size={28} color="#fff" style={{ marginRight: 10 }} />
      <Text style={[styles.customHeaderTitle, { color: '#fff' }]}>Profile</Text>
    </View>
  );
}
// Hide the default navigation header for this screen (Expo Router/React Navigation)
export const screenOptions = {
  headerShown: false,
};
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUser } from '../../contexts/UserContext';

export default function Profile() {
  const { userInfo } = useUser();

  const menuItems = [
    { 
      icon: 'person', 
      title: 'Edit Profile', 
      action: () => router.push('/profile/edit'),
      description: 'Update your personal information'
    },
    { 
      icon: 'notifications', 
      title: 'Notifications', 
      action: () => router.push('/profile/notifications'),
      description: 'Manage notification preferences'
    },
    { 
      icon: 'location', 
      title: 'Location Settings', 
      action: () => router.push('/profile/location'),
      description: 'Configure location permissions'
    },
    { 
      icon: 'shield-checkmark', 
      title: 'Privacy & Security', 
      action: () => router.push('/profile/privacy'),
      description: 'Manage privacy and security settings'
    },
    { 
      icon: 'help-circle', 
      title: 'Help & Support', 
      action: () => router.push('/profile/help'),
      description: 'Get help and contact support'
    },
    { 
      icon: 'information-circle', 
      title: 'About App', 
      action: () => router.push('/profile/about'),
      description: 'App version and information'
    },
    { 
      icon: 'settings', 
      title: 'App Settings', 
      action: () => router.push('/profile/settings'),
      description: 'General app configuration'
    },
    { 
      icon: 'document-text', 
      title: 'Terms & Privacy', 
      action: () => router.push('/profile/terms'),
      description: 'Read terms of service and privacy policy'
    },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: async () => {
            try {
              await AsyncStorage.removeItem('userProfile');
              await AsyncStorage.removeItem('isOnboarded');
              await AsyncStorage.removeItem('latestAttendance');
            } catch {}
            
          } },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* User Info Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              {userInfo.profileImage ? (
                <Image source={{ uri: userInfo.profileImage }} style={styles.profileImage} />
              ) : (
                <Ionicons name="person" size={40} color="#ffffff" />
              )}
            </View>
          </View>
          <Text style={styles.userName}>{userInfo.name}</Text>
          <Text style={styles.userEmail}>{userInfo.email}</Text>
          <Text style={styles.userRole}>{userInfo.role} • {userInfo.department}</Text>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.action}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name={item.icon as any} size={24} color="#007AFF" />
                </View>
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemTitle}>{item.title}</Text>
                  <Text style={styles.menuItemDescription}>{item.description}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out" size={24} color="#F44336" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    marginBottom: 10,
  },
  customHeaderTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  userCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#555555',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 12,
    color: '#999999',
  },
  menuSection: {
    backgroundColor: '#333333',
    borderRadius: 12,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#444444',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#444444',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuItemContent: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
    marginBottom: 2,
  },
  menuItemDescription: {
    fontSize: 12,
    color: '#999999',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 24,
  },
  logoutText: {
    fontSize: 16,
    color: '#F44336',
    marginLeft: 8,
    fontWeight: '600',
  },
}); 