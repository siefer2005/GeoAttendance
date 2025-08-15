// Custom Header Component
function CustomHeader() {
  return (
    <View style={styles.customHeader}>
      <Ionicons name="bar-chart" size={28} color="#fff" style={{ marginRight: 10 }} />
      <Text style={[styles.customHeaderTitle, { color: '#fff' }]}>Reports</Text>
    </View>
  );
}
// Hide the default navigation header for this screen (Expo Router/React Navigation)
export const screenOptions = {
  headerShown: false,
};
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useUser } from '../../contexts/UserContext';
import { subscribeAttendance } from '../../utils/firebase-crud';

export default function Reports() {
  const { userInfo } = useUser();
  const [records, setRecords] = useState<Array<{ className: string; status: string; timestamp: string }>>([]);

  useEffect(() => {
    if (!userInfo?.studentId) return;
    const unsubscribe = subscribeAttendance(userInfo.studentId, (rows) => {
      setRecords(
        rows.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      );
    });
    return () => unsubscribe && unsubscribe();
  }, [userInfo?.studentId]);

  const attendanceData = useMemo(() => {
    const byClass: Record<string, { present: number; absent: number; late: number; total: number }> = {};
    for (const rec of records) {
      const key = rec.className || 'Unknown Class';
      if (!byClass[key]) byClass[key] = { present: 0, absent: 0, late: 0, total: 0 };
      if (rec.status === 'Present') byClass[key].present += 1;
      else if (rec.status === 'Absent') byClass[key].absent += 1;
      else if (rec.status === 'Late') byClass[key].late += 1;
      byClass[key].total += 1;
    }
    return Object.entries(byClass)
      .map(([cls, agg]) => ({ class: cls, ...agg }))
      .sort((a, b) => a.class.localeCompare(b.class));
  }, [records]);

  const overallStats = useMemo(() => {
    const totalClasses = attendanceData.length;
    const totals = attendanceData.reduce(
      (acc, item) => {
        acc.present += item.present;
        acc.absent += item.absent;
        acc.late += item.late;
        acc.total += item.total;
        return acc;
      },
      { present: 0, absent: 0, late: 0, total: 0 }
    );
    const attended = totals.present + totals.late;
    const averageAttendance = totals.total > 0 ? Math.round((attended / totals.total) * 1000) / 10 : 0;
    return { totalClasses, totalPresents: totals.present, averageAttendance };
  }, [attendanceData]);

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overall Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overall Statistics</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="school" size={24} color="#007AFF" />
              <Text style={styles.statNumber}>{overallStats.totalClasses}</Text>
              <Text style={styles.statLabel}>Classes</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="people" size={24} color="#007AFF" />
              <Text style={styles.statNumber}>{overallStats.totalPresents}</Text>
              <Text style={styles.statLabel}>Total Presents</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="trending-up" size={24} color="#007AFF" />
              <Text style={styles.statNumber}>{overallStats.averageAttendance}%</Text>
              <Text style={styles.statLabel}>Attendance</Text>
            </View>
          </View>
        </View>

        {/* Class-wise Reports */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Class-wise Reports</Text>
          {attendanceData.map((data, index) => (
            <View key={`${data.class}-${index}`} style={styles.reportCard}>
              <Text style={styles.className}>{data.class}</Text>
              <View style={styles.attendanceRow}>
                <View style={styles.attendanceItem}>
                  <Text style={styles.attendanceLabel}>Present</Text>
                  <Text style={[styles.attendanceNumber, styles.presentText]}>{data.present}</Text>
                </View>
                <View style={styles.attendanceItem}>
                  <Text style={styles.attendanceLabel}>Absent</Text>
                  <Text style={[styles.attendanceNumber, styles.absentText]}>{data.absent}</Text>
                </View>
                <View style={styles.attendanceItem}>
                  <Text style={styles.attendanceLabel}>Total</Text>
                  <Text style={styles.attendanceNumber}>{data.total}</Text>
                </View>
              </View>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { width: `${((data.present + data.late) / data.total) * 100}%` }
                  ]} 
                />
              </View>
            </View>
          ))}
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
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 8,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#cccccc',
  },
  reportCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  className: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  attendanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  attendanceItem: {
    alignItems: 'center',
  },
  attendanceLabel: {
    fontSize: 12,
    color: '#cccccc',
    marginBottom: 4,
  },
  attendanceNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  presentText: {
    color: '#4CAF50',
  },
  absentText: {
    color: '#F44336',
  },
  lateText: {
    color: '#FF9800',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#555555',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
}); 