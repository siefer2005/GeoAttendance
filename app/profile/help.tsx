import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Help() {
  const faqItems = [
    {
      question: 'How do I mark attendance?',
      answer: 'Navigate to the Classes tab, select a class, and use the attendance screen to mark students as Present, Late, or Absent.',
    },
    {
      question: 'Why is location required?',
      answer: 'Location is required to ensure attendance is marked within campus boundaries for security and accuracy.',
    },
    {
      question: 'How do I change my password?',
      answer: 'Go to Profile > Edit Profile to update your account information including password.',
    },
    {
      question: 'Can I use the app offline?',
      answer: 'Currently, the app requires an internet connection for real-time attendance tracking and data synchronization.',
    },
  ];

  const supportOptions = [
    {
      title: 'Email Support',
      description: 'Send us an email',
      icon: 'mail',
      action: () => console.log('Email support'),
    },
    {
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: 'chatbubbles',
      action: () => console.log('Live chat'),
    },
    {
      title: 'Phone Support',
      description: 'Call us directly',
      icon: 'call',
      action: () => console.log('Phone support'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <Ionicons name="help-circle" size={48} color="#007AFF" />
          <Text style={styles.headerTitle}>Help & Support</Text>
          <Text style={styles.headerDescription}>
            Get help with using the app or contact our support team
          </Text>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqItems.map((item, index) => (
            <View key={index} style={styles.faqItem}>
              <Text style={styles.question}>{item.question}</Text>
              <Text style={styles.answer}>{item.answer}</Text>
            </View>
          ))}
        </View>

        {/* Contact Support */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Support</Text>
          {supportOptions.map((option, index) => (
            <TouchableOpacity key={index} style={styles.supportItem} onPress={option.action}>
              <View style={styles.supportLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name={option.icon as any} size={24} color="#007AFF" />
                </View>
                <View style={styles.supportContent}>
                  <Text style={styles.supportTitle}>{option.title}</Text>
                  <Text style={styles.supportDescription}>{option.description}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>App Information</Text>
          <Text style={styles.infoText}>Version: 1.0.0</Text>
          <Text style={styles.infoText}>Build: 2024.1.0</Text>
          <Text style={styles.infoText}>Platform: React Native (Expo)</Text>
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
  faqItem: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  question: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  answer: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
  },
  supportItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  supportLeft: {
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
  supportContent: {
    flex: 1,
  },
  supportTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  supportDescription: {
    fontSize: 14,
    color: '#999999',
  },
  infoSection: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 30,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 4,
  },
}); 