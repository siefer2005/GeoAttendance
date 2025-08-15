import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { getThemeColors } from '../../utils/theme';

export default function Settings() {
  const { theme, toggleTheme, isDark } = useTheme();
  const colors = getThemeColors(theme);
  
  const [appSettings, setAppSettings] = useState({
    darkMode: isDark,
    autoSync: true,
    soundEffects: false,
    hapticFeedback: true,
    language: 'English',
    timezone: 'UTC-8 (PST)',
  });

  // Sync dark mode state with theme context
  useEffect(() => {
    setAppSettings(prev => ({
      ...prev,
      darkMode: isDark
    }));
  }, [isDark]);

  const toggleSwitch = (key: keyof typeof appSettings) => {
    if (key === 'darkMode') {
      toggleTheme();
    }
    setAppSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const settingsItems = [
    {
      key: 'darkMode' as keyof typeof appSettings,
      title: 'Dark Mode',
      description: 'Use dark theme throughout the app',
      icon: 'moon',
      type: 'switch',
      // This switch toggles the theme for the whole app using toggleTheme()
    },
    {
      key: 'autoSync' as keyof typeof appSettings,
      title: 'Auto Sync',
      description: 'Automatically sync data when online',
      icon: 'sync',
      type: 'switch',
    },
    {
      key: 'soundEffects' as keyof typeof appSettings,
      title: 'Sound Effects',
      description: 'Play sounds for notifications and actions',
      icon: 'volume-high',
      type: 'switch',
    },
  ];

  const preferenceItems = [
    {
      title: 'Language',
      value: appSettings.language,
      icon: 'language',
      action: () => console.log('Language settings'),
    },
    {
      title: 'Timezone',
      value: appSettings.timezone,
      icon: 'time',
      action: () => console.log('Timezone settings'),
    },
    {
      title: 'Data Usage',
      value: 'WiFi Only',
      icon: 'wifi',
      action: () => console.log('Data usage settings'),
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={[styles.content, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <Ionicons name="settings" size={48} color={colors.primary} />
          <Text style={[styles.headerTitle, { color: colors.text }]}>App Settings</Text>
          <Text style={[styles.headerDescription, { color: colors.textSecondary }]}>
            Customize your app experience and preferences
          </Text>
        </View>

        {/* General Settings */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>General Settings</Text>
          {settingsItems.map((item) => (
            <View key={item.key} style={[styles.settingItem, { backgroundColor: colors.surface }]}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.surfaceSecondary }]}>
                  <Ionicons name={item.icon as any} size={24} color={colors.primary} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>{item.title}</Text>
                  <Text style={[styles.settingDescription, { color: colors.textTertiary }]}>{item.description}</Text>
                </View>
              </View>
              <Switch
                value={appSettings[item.key] as boolean}
                onValueChange={() => toggleSwitch(item.key)}
                trackColor={colors.switchTrack}
                thumbColor={colors.switchThumb[appSettings[item.key] as boolean ? 'true' : 'false']}
              />
            </View>
          ))}
        </View>

        {/* Preferences */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Preferences</Text>
          {preferenceItems.map((item, index) => (
            <TouchableOpacity key={index} style={[styles.settingItem, { backgroundColor: colors.surface }]} onPress={item.action}>
              <View style={styles.settingLeft}>
                <View style={[styles.iconContainer, { backgroundColor: colors.surfaceSecondary }]}>
                  <Ionicons name={item.icon as any} size={24} color={colors.primary} />
                </View>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingTitle, { color: colors.text }]}>{item.title}</Text>
                  <Text style={[styles.settingValue, { color: colors.primary }]}>{item.value}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Data Management</Text>
          <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.surface }]}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconContainer, { backgroundColor: colors.surfaceSecondary }]}>
                <Ionicons name="cloud-download" size={24} color={colors.primary} />
              </View>
              <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Export Data</Text>
                <Text style={[styles.settingDescription, { color: colors.textTertiary }]}>Download your attendance data</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.surface }]}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconContainer, { backgroundColor: colors.surfaceSecondary }]}>
                <Ionicons name="trash" size={24} color={colors.error} />
              </View>
              <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Clear Cache</Text>
                <Text style={[styles.settingDescription, { color: colors.textTertiary }]}>Free up storage space</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        {/* Reset Options */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Reset Options</Text>
          <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.surface }]}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconContainer, { backgroundColor: colors.surfaceSecondary }]}>
                <Ionicons name="refresh" size={24} color={colors.warning} />
              </View>
              <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Reset Settings</Text>
                <Text style={[styles.settingDescription, { color: colors.textTertiary }]}>Restore default settings</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </TouchableOpacity>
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
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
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
  settingValue: {
    fontSize: 14,
    color: '#007AFF',
  },
}); 