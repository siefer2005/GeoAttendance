import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';

export default function Privacy() {
  const [privacySettings, setPrivacySettings] = useState({
    biometricAuth: true,
    autoLock: true,
    dataSharing: false,
    analytics: true,
    locationHistory: false,
  });

  const toggleSwitch = (key: keyof typeof privacySettings) => {
    setPrivacySettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const privacyItems = [
    {
      key: 'biometricAuth' as keyof typeof privacySettings,
      title: 'Biometric Authentication',
      description: 'Use fingerprint or face ID to unlock app',
      icon: 'finger-print',
    },
    {
      key: 'autoLock' as keyof typeof privacySettings,
      title: 'Auto Lock',
      description: 'Lock app when inactive for 5 minutes',
      icon: 'lock-closed',
    },
    {
      key: 'dataSharing' as keyof typeof privacySettings,
      title: 'Data Sharing',
      description: 'Share anonymous usage data for improvements',
      icon: 'share',
    },
    {
      key: 'analytics' as keyof typeof privacySettings,
      title: 'Analytics',
      description: 'Allow app analytics and crash reporting',
      icon: 'analytics',
    },
    {
      key: 'locationHistory' as keyof typeof privacySettings,
      title: 'Location History',
      description: 'Store location history for attendance records',
      icon: 'time',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <Ionicons name="shield-checkmark" size={48} color="#007AFF" />
          <Text style={styles.headerTitle}>Privacy & Security</Text>
          <Text style={styles.headerDescription}>
            Manage your privacy and security settings
          </Text>
        </View>

        <View style={styles.settingsSection}>
          {privacyItems.map((item) => (
            <View key={item.key} style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name={item.icon as any} size={24} color="#007AFF" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingDescription}>{item.description}</Text>
                </View>
              </View>
              <Switch
                value={privacySettings[item.key]}
                onValueChange={() => toggleSwitch(item.key)}
                trackColor={{ false: '#444444', true: '#007AFF' }}
                thumbColor={privacySettings[item.key] ? '#ffffff' : '#cccccc'}
              />
            </View>
          ))}
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoText}>
            Your privacy is important to us. We only collect data necessary for app functionality.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerSection: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 22,
  },
  settingsSection: {
    marginBottom: 30,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  settingLeft: {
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
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#999999',
  },
  infoSection: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    textAlign: 'center',
  },
}); 