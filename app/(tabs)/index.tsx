// Hide the default navigation header for this screen (Expo Router/React Navigation)
export const screenOptions = {
  headerShown: false,
};
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUser } from '../../contexts/UserContext';
import { getAttendance } from '../../utils/firebase-crud';

// Custom Header Component
function CustomHeader() {
  return (
    <View style={styles.customHeader}>
      <Ionicons name="bar-chart" size={28} color="#fff" style={{ marginRight: 10 }} />
      <Text style={styles.customHeaderTitle}>College Dashboard</Text>
    </View>
  );
}

type AttendanceInfo = { className: string; status: string; timestamp: string };

export default function Dashboard() {
  const { userInfo } = useUser();
  const [records, setRecords] = useState<AttendanceInfo[]>([]);

  useEffect(() => {
    let isMounted = true;
    async function fetchFromFirestore() {
      try {
        if (!userInfo?.studentId) return;
        const list = await getAttendance(userInfo.studentId);
        // Ensure shape and sort by newest first
        const normalized: AttendanceInfo[] = list
          .map((r: any) => ({
            className: r.className,
            status: r.status,
            timestamp: r.timestamp,
          }))
          .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        if (isMounted) setRecords(normalized);
      } catch (e) {
        console.error('Failed to fetch attendance from Firestore:', e);
      }
    }
    fetchFromFirestore();
    return () => {
      isMounted = false;
    };
  }, [userInfo?.studentId]);

  const presentCount = useMemo(() => records.filter(r => r.status === 'Present').length, [records]);
  const absentCount = useMemo(() => records.filter(r => r.status === 'Absent').length, [records]);

  const handleNotificationPress = () => {
    // TODO: Show notifications
    console.log('Notifications pressed');
  };

  const handleViewClass = (className: string) => {
    router.push(`/attendance/${className}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Today's Classes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Classes</Text>
          
          <View style={styles.classCard}>
            <View style={styles.classInfo}>
              <Text style={styles.className}>Math 101</Text>
              <Text style={styles.classTime}>10:00 AM - 11:00 AM</Text>
              <TouchableOpacity 
                style={styles.viewButton}
                onPress={() => handleViewClass('Math 101')}
              >
                <Text style={styles.viewButtonText}>View</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.classImage}>
              <View style={styles.imagePlaceholder}>
                <Ionicons name="school" size={32} color="#ffffff" />
              </View>
            </View>
          </View>

          <View style={styles.classCard}>
            <View style={styles.classInfo}>
              <Text style={styles.className}>History 202</Text>
              <Text style={styles.classTime}>11:30 AM - 12:30 PM</Text>
              <TouchableOpacity 
                style={styles.viewButton}
                onPress={() => handleViewClass('History 202')}
              >
                <Text style={styles.viewButtonText}>View</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.classImage}>
              <View style={styles.imagePlaceholder}>
                <Ionicons name="school" size={32} color="#ffffff" />
              </View>
            </View>
          </View>
        </View>

        {/* Attendance Summary Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Attendance Summary</Text>
          <View style={styles.summaryContainer}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Present</Text>
              <Text style={styles.summaryNumber}>{presentCount}</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Absent</Text>
              <Text style={styles.summaryNumber}>{absentCount}</Text>
            </View>
          </View>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          {records.length > 0 ? (
            records.slice(0, 3).map((item, idx) => (
              <View key={`${item.className}-${item.timestamp}-${idx}`} style={styles.notificationItem}>
                <View style={styles.notificationIcon}>
                  <Ionicons name={item.status === 'Present' ? 'checkmark-circle' : 'close-circle'} size={20} color={item.status === 'Present' ? '#4CAF50' : '#F44336'} />
                </View>
                <View style={styles.notificationContent}>
                  <Text style={styles.notificationTitle}>Attendance: {item.status}</Text>
                  <Text style={styles.notificationSubtitle}>{item.className} • {new Date(item.timestamp).toLocaleString()}</Text>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.notificationItem}>
              <View style={styles.notificationIcon}>
                <Ionicons name="information-circle" size={20} color="#cccccc" />
              </View>
              <View style={styles.notificationContent}>
                <Text style={styles.notificationTitle}>No attendance marked yet</Text>
                <Text style={styles.notificationSubtitle}>You haven't marked attendance today.</Text>
              </View>
            </View>
          )}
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
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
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
    marginBottom: 12,
  },
  viewButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  viewButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  classImage: {
    marginLeft: 16,
  },
  imagePlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: '#555555',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summaryContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#ffffff',
    marginBottom: 8,
  },
  summaryNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#555555',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 2,
  },
  notificationSubtitle: {
    fontSize: 14,
    color: '#cccccc',
  },
});
