// Custom Header Component
function CustomHeader() {
  return (
    <View style={styles.customHeader}>
      <Ionicons name="book" size={28} color="#fff" style={{ marginRight: 10 }} />
      <Text style={[styles.customHeaderTitle, { color: '#fff' }]}>Classes</Text>
    </View>
  );
}
// Hide the default navigation header for this screen (Expo Router/React Navigation)
export const screenOptions = {
  headerShown: false,
};
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Classes() {
  const classes = [
    { id: 1, name: 'Math 101', time: '10:00 AM - 11:00 AM', students: 30, room: 'Room 101' },
    { id: 2, name: 'History 202', time: '11:30 AM - 12:30 PM', students: 25, room: 'Room 205' },
    { id: 3, name: 'Physics 301', time: '2:00 PM - 3:00 PM', students: 20, room: 'Lab 3' },
    { id: 4, name: 'English 101', time: '3:30 PM - 4:30 PM', students: 35, room: 'Room 102' },
  ];

  const handleClassPress = (className: string) => {
    router.push(`/attendance/${className}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {classes.map((classItem) => (
          <TouchableOpacity
            key={classItem.id}
            style={styles.classCard}
            onPress={() => handleClassPress(classItem.name)}
          >
            <View style={styles.classInfo}>
              <Text style={styles.className}>{classItem.name}</Text>
              <Text style={styles.classTime}>{classItem.time}</Text>
              <Text style={styles.classDetails}>
                {classItem.students} students • {classItem.room}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#666666" />
          </TouchableOpacity>
        ))}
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
    paddingTop: 24,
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
  classCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  classTime: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 4,
  },
  classDetails: {
    fontSize: 12,
    color: '#999999',
  },
});