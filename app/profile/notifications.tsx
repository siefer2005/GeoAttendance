import { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Notifications() {
  const [notificationSettings, setNotificationSettings] = useState({
    attendanceAlerts: true,
    classReminders: true,
    lateNotifications: true,
    weeklyReports: false,
    systemUpdates: true,
    marketingEmails: false,
  });

  const toggleSwitch = (key: keyof typeof notificationSettings) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const notificationItems = [
    {
      key: 'attendanceAlerts' as keyof typeof notificationSettings,
      title: 'Attendance Alerts',
      description: 'Get notified when attendance is marked',
      icon: 'checkmark-circle',
    },
    {
      key: 'classReminders' as keyof typeof notificationSettings,
      title: 'Class Reminders',
      description: 'Reminders before class starts',
      icon: 'time',
    },
    {
      key: 'lateNotifications' as keyof typeof notificationSettings,
      title: 'Late Student Notifications',
      description: 'Alerts when students arrive late',
      icon: 'warning',
    },
    {
      key: 'weeklyReports' as keyof typeof notificationSettings,
      title: 'Weekly Reports',
      description: 'Receive weekly attendance summaries',
      icon: 'document-text',
    },
    {
      key: 'systemUpdates' as keyof typeof notificationSettings,
      title: 'System Updates',
      description: 'Important app updates and maintenance',
      icon: 'refresh',
    },
    {
      key: 'marketingEmails' as keyof typeof notificationSettings,
      title: 'Marketing Emails',
      description: 'News and promotional content',
      icon: 'mail',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Info */}
        <View style={styles.headerSection}>
          <Ionicons name="notifications" size={48} color="#007AFF" />
          <Text style={styles.headerTitle}>Notification Settings</Text>
          <Text style={styles.headerDescription}>
            Choose which notifications you want to receive
          </Text>
        </View>

        {/* Notification Settings */}
        <View style={styles.settingsSection}>
          {notificationItems.map((item) => (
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
                value={notificationSettings[item.key]}
                onValueChange={() => toggleSwitch(item.key)}
                trackColor={{ false: '#444444', true: '#007AFF' }}
                thumbColor={notificationSettings[item.key] ? '#ffffff' : '#cccccc'}
              />
            </View>
          ))}
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoText}>
            You can change these settings at any time. Some notifications are required for app functionality.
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