import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Terms() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <Ionicons name="document-text" size={48} color="#007AFF" />
          <Text style={styles.headerTitle}>Terms & Privacy</Text>
          <Text style={styles.headerDescription}>
            Read our terms of service and privacy policy
          </Text>
        </View>

        {/* Terms of Service */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Terms of Service</Text>
          <View style={styles.legalCard}>
            <Text style={styles.legalTitle}>1. Acceptance of Terms</Text>
            <Text style={styles.legalText}>
              By using Campus Connect, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the application.
            </Text>

            <Text style={styles.legalTitle}>2. Use of Service</Text>
            <Text style={styles.legalText}>
              Campus Connect is designed for educational institutions to manage attendance. You agree to use the service only for its intended purpose and in compliance with all applicable laws.
            </Text>

            <Text style={styles.legalTitle}>3. User Responsibilities</Text>
            <Text style={styles.legalText}>
              You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use.
            </Text>

            <Text style={styles.legalTitle}>4. Location Services</Text>
            <Text style={styles.legalText}>
              The app requires location access to verify attendance within campus boundaries. Location data is used solely for attendance verification and is not shared with third parties.
            </Text>

            <Text style={styles.legalTitle}>5. Prohibited Activities</Text>
            <Text style={styles.legalText}>
              You may not use the service to: violate any laws, infringe on others' rights, attempt to gain unauthorized access, or interfere with the service's operation.
            </Text>
          </View>
        </View>

        {/* Privacy Policy */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy Policy</Text>
          <View style={styles.legalCard}>
            <Text style={styles.legalTitle}>Information We Collect</Text>
            <Text style={styles.legalText}>
              We collect information you provide directly to us, such as account information, attendance records, and location data for attendance verification.
            </Text>

            <Text style={styles.legalTitle}>How We Use Information</Text>
            <Text style={styles.legalText}>
              We use the collected information to provide attendance services, improve our app, and ensure compliance with educational requirements.
            </Text>

            <Text style={styles.legalTitle}>Information Sharing</Text>
            <Text style={styles.legalText}>
              We do not sell, trade, or otherwise transfer your personal information to third parties, except as required by law or with your explicit consent.
            </Text>

            <Text style={styles.legalTitle}>Data Security</Text>
            <Text style={styles.legalText}>
              We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
            </Text>

            <Text style={styles.legalTitle}>Data Retention</Text>
            <Text style={styles.legalText}>
              We retain your information for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your data.
            </Text>
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactCard}>
            <Text style={styles.contactText}>
              If you have any questions about these Terms of Service or Privacy Policy, please contact us:
            </Text>
            <Text style={styles.contactInfo}>Email: support@campusconnect.edu</Text>
            <Text style={styles.contactInfo}>Phone: +1 (555) 123-4567</Text>
            <Text style={styles.contactInfo}>Address: 123 Campus Drive, San Francisco, CA 94102</Text>
          </View>
        </View>

        {/* Last Updated */}
        <View style={styles.footerSection}>
          <Text style={styles.footerText}>
            Last updated: January 2024
          </Text>
          <Text style={styles.footerText}>
            Version: 1.0.0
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
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  legalCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  legalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginTop: 16,
    marginBottom: 8,
  },
  legalText: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 16,
  },
  contactCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  contactText: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 16,
  },
  contactInfo: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 8,
  },
  footerSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
}); 