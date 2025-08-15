import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function About() {
  const appInfo = {
    name: 'Campus Connect',
    version: '1.0.0',
    build: '2024.1.0',
    description: 'A comprehensive geo-location based attendance system for college campuses.',
    features: [
      'Role-based authentication (Student/Teacher)',
      'Geo-location attendance marking',
      'Real-time dashboard and reports',
      'Campus boundary validation',
      'Modern dark theme UI',
    ],
  };

  const teamInfo = [
    {
      name: 'Development Team',
      role: 'React Native & TypeScript',
    },
    {
      name: 'Design Team',
      role: 'UI/UX Design',
    },
    {
      name: 'Testing Team',
      role: 'Quality Assurance',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* App Logo and Info */}
        <View style={styles.headerSection}>
          <View style={styles.logoContainer}>
            <Ionicons name="school" size={64} color="#007AFF" />
          </View>
          <Text style={styles.appName}>{appInfo.name}</Text>
          <Text style={styles.appVersion}>Version {appInfo.version}</Text>
          <Text style={styles.appDescription}>{appInfo.description}</Text>
        </View>

        {/* App Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          {appInfo.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* Technical Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Technical Information</Text>
          <View style={styles.techCard}>
            <View style={styles.techRow}>
              <Text style={styles.techLabel}>Platform:</Text>
              <Text style={styles.techValue}>React Native (Expo)</Text>
            </View>
            <View style={styles.techRow}>
              <Text style={styles.techLabel}>Language:</Text>
              <Text style={styles.techValue}>TypeScript</Text>
            </View>
            <View style={styles.techRow}>
              <Text style={styles.techLabel}>Navigation:</Text>
              <Text style={styles.techValue}>Expo Router</Text>
            </View>
            <View style={styles.techRow}>
              <Text style={styles.techLabel}>Location:</Text>
              <Text style={styles.techValue}>Expo Location</Text>
            </View>
            <View style={styles.techRow}>
              <Text style={styles.techLabel}>Build:</Text>
              <Text style={styles.techValue}>{appInfo.build}</Text>
            </View>
          </View>
        </View>

        {/* Team Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Development Team</Text>
          {teamInfo.map((member, index) => (
            <View key={index} style={styles.teamItem}>
              <View style={styles.teamAvatar}>
                <Ionicons name="person" size={24} color="#ffffff" />
              </View>
              <View style={styles.teamContent}>
                <Text style={styles.teamName}>{member.name}</Text>
                <Text style={styles.teamRole}>{member.role}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Copyright */}
        <View style={styles.copyrightSection}>
          <Text style={styles.copyrightText}>
            © 2024 Campus Connect. All rights reserved.
          </Text>
          <Text style={styles.copyrightText}>
            Made with ❤️ for better education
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
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  appVersion: {
    fontSize: 16,
    color: '#007AFF',
    marginBottom: 16,
  },
  appDescription: {
    fontSize: 16,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 20,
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
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#ffffff',
    marginLeft: 12,
  },
  techCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  techRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#444444',
  },
  techLabel: {
    fontSize: 16,
    color: '#cccccc',
    fontWeight: '500',
  },
  techValue: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
  },
  teamItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  teamAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#555555',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  teamContent: {
    flex: 1,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  teamRole: {
    fontSize: 14,
    color: '#999999',
  },
  copyrightSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  copyrightText: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
    marginBottom: 4,
  },
}); 