import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as ScreenCapture from 'expo-screen-capture';
import { useEffect, useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import CustomAlert from '../../components/CustomAlert';
import { useLocation } from '../../contexts/LocationContext';
import { useUser } from '../../contexts/UserContext';
import { useCustomAlert } from '../../hooks/useCustomAlert';
import { addAttendance, getAttendance } from '../../utils/firebase-crud';
import {
  CAMPUS_CENTER,
  formatLocationData,
  getCurrentLocation,
  getLocationStatus,
  requestLocationPermission
} from '../../utils/location';

type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Not Marked';

// CAMPUS_CENTER imported from utils/location

export default function AttendanceScreen() {
  // Allow screenshots when this screen is mounted
  useEffect(() => {
    ScreenCapture.allowScreenCaptureAsync();
  }, []);
  const { class: className } = useLocalSearchParams<{ class: string }>();
  const [attendanceStatus, setAttendanceStatus] = useState<AttendanceStatus>('Not Marked');
  const [isAttendanceMarked, setIsAttendanceMarked] = useState(false);
  const [attendanceHistory, setAttendanceHistory] = useState<any[]>([]);
  
  const { userInfo } = useUser();
  const { 
    currentLocation, 
    locationPermission, 
    isLoading, 
    setCurrentLocation, 
    setLocationPermission, 
    setIsLoading 
  } = useLocation();
  const { alertConfig, showAlert, hideAlert } = useCustomAlert();

  const router = useRouter();

  // Get student details from user context
  const student = {
    id: userInfo.studentId,
    name: userInfo.name,
    profileImage: userInfo.profileImage,
    rollNumber: userInfo.studentId,
    department: userInfo.department,
    year: userInfo.year,
    semester: userInfo.semester
  };
  function CustomHeader() {
    return (
      <View style={styles.customHeader}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 10 }}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Ionicons name="clipboard" size={28} color="#fff" style={{ marginRight: 10 }} />
        <Text style={styles.customHeaderTitle}>{className}</Text>
      </View>
    );
  }

  useEffect(() => {
    const initializeLocation = async () => {
      console.log('Initializing location services...');
      await handleRequestLocationPermission();
      
      // If permission is granted but no location, try to get it
      if (locationPermission && !currentLocation) {
        console.log('Permission granted but no location, attempting to get location...');
        await handleGetCurrentLocation();
      }
    };
    
    initializeLocation();
  }, []);

  useEffect(() => {
    async function fetchAttendance() {
      if (userInfo?.studentId) {
        const records = await getAttendance(userInfo.studentId);
        // Filter for this class only
        setAttendanceHistory(records.filter((rec: any) => rec.className === className));
      }
    }
    fetchAttendance();
  }, [userInfo?.studentId, className, isAttendanceMarked]);

  const handleRequestLocationPermission = async () => {
    try {
      const hasPermission = await requestLocationPermission();
      setLocationPermission(hasPermission);
      
      if (hasPermission) {
        handleGetCurrentLocation();
      } else {
        showAlert(
          'Location Permission Required',
          'This app needs location access to mark attendance. Please enable location permissions in settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Settings', onPress: () => requestLocationPermission() },
          ]
        );
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
      showAlert('Error', 'Failed to request location permission');
    }
  };

  const handleGetCurrentLocation = async () => {
    try {
      setIsLoading(true);
      console.log('Getting current location for attendance...');
      
      const currentLocation = await getCurrentLocation();
      setCurrentLocation(currentLocation);
      
      if (currentLocation) {
        console.log('Location obtained for attendance:', formatLocationData(currentLocation));
        const status = getLocationStatus(currentLocation);
        console.log('Location validation status:', status);
      } else {
        console.log('Failed to get location for attendance');
      }
    } catch (error) {
      console.error('Error getting location:', error);
      showAlert('Error', 'Failed to get current location');
    } finally {
      setIsLoading(false);
    }
  };

  const handleTestLocation = async () => {
    try {
      console.log('Running location test...');
      
      // Import the test function
      const { testLocationSetup } = await import('../../utils/location');
      const testResults = await testLocationSetup();
      
      showAlert(
        'Location Test Results',
        `Permission: ${testResults.hasPermission ? 'Granted' : 'Denied'}\n` +
        `Location Services: ${testResults.isEnabled ? 'Enabled' : 'Disabled'}\n` +
        `Location: ${testResults.location ? 'Obtained' : 'Failed'}\n` +
        `Current State - Permission: ${locationPermission ? 'Granted' : 'Denied'}\n` +
        `Current State - Location: ${currentLocation ? 'Available' : 'Not Available'}\n` +
        `Check console for detailed logs.`
      );
    } catch (error) {
      console.error('Error running location test:', error);
      showAlert('Error', 'Failed to run location test');
    }
  };

  const handleMarkAttendance = async (status: AttendanceStatus) => {
    if (isAttendanceMarked) {
      showAlert(
        'Attendance Already Marked',
        'You have already marked your attendance for this class.',
        [{ text: 'OK' }]
      );
      return;
    }

    if (status === 'Present') {
      if (!currentLocation) {
        showAlert(
          'Location Required',
          'Please ensure your location is available before marking attendance.',
          [{ text: 'OK' }]
        );
        return;
      }

      const locationStatus = getLocationStatus(currentLocation);
      if (!locationStatus.isValid) {
        showAlert(
          'Invalid Location',
          'You must be within the campus area to mark attendance.',
          [{ text: 'OK' }]
        );
        return;
      }
    }

    setAttendanceStatus(status);
    setIsAttendanceMarked(true);

    // Save to Firestore
    try {
      await addAttendance({
        studentId: userInfo.studentId,
        className,
        status,
        timestamp: new Date().toISOString(),
      });
    } catch (e) {
      console.error('Failed to save attendance to Firestore:', e);
    }

    // Save to AsyncStorage
    try {
      await AsyncStorage.setItem(
        'latestAttendance',
        JSON.stringify({
          className,
          status,
          timestamp: new Date().toISOString(),
        })
      );
    } catch (e) {
      console.error('Failed to save attendance status:', e);
    }

    showAlert(
      'Attendance Marked Successfully',
      `You have been marked as ${status} for ${className}`,
      [
        {
          text: 'OK',
          onPress: () => {
            // TODO: Send attendance data to server
            console.log('Attendance marked:', {
              studentId: userInfo.studentId,
              studentName: userInfo.name,
              className,
              status,
              location: currentLocation,
              timestamp: new Date().toISOString(),
            });
          },
        },
      ]
    );
  };



  const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case 'Present':
        return '#4CAF50';
      case 'Absent':
        return '#F44336';
      case 'Late':
        return '#FF9800';
      case 'Not Marked':
        return '#666666';
      default:
        return '#666666';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Student Info Card */}
        <View style={styles.studentCard}>
          <View style={styles.studentInfo}>
            <View style={styles.avatarContainer}>
              {student.profileImage ? (
                <Image source={{ uri: student.profileImage }} style={styles.profileImage} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Ionicons name="person" size={32} color="#ffffff" />
                </View>
              )}
            </View>
            <View style={styles.studentDetails}>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.studentRoll}>Student ID: {student.rollNumber}</Text>
              <Text style={styles.studentDepartment}>{student.department}</Text>
              <Text style={styles.studentYear}>{student.year} • {student.semester}</Text>
            </View>
          </View>
        </View>

        {/* Location Status */}
        <View style={styles.locationCard}>
          <View style={styles.locationHeader}>
            <Ionicons name="location" size={20} color="#007AFF" />
            <Text style={styles.locationTitle}>Location Status</Text>
          </View>
          
          {isLoading ? (
            <Text style={styles.locationText}>Getting location...</Text>
          ) : locationPermission ? (
            <View>
              <Text style={styles.locationText}>
                ✅ Location access granted
              </Text>
              {currentLocation && (
                <View>
                  <Text style={styles.coordinates}>
                    {formatLocationData(currentLocation)}
                  </Text>
                  <Text style={[styles.locationStatus, { color: getLocationStatus(currentLocation).isValid ? '#4CAF50' : '#F44336' }]}>
                    {getLocationStatus(currentLocation).message}
                  </Text>
                </View>
              )}
            </View>
          ) : (
            <View>
              <Text style={styles.locationText}>
                ❌ Location access required
              </Text>
              <TouchableOpacity 
                style={styles.permissionButton} 
                onPress={handleRequestLocationPermission}
              >
                <Ionicons name="location" size={16} color="#ffffff" />
                <Text style={styles.permissionButtonText}>Grant Location Permission</Text>
              </TouchableOpacity>
            </View>
          )}
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.refreshButton} onPress={handleGetCurrentLocation}>
              <Ionicons name="refresh" size={16} color="#007AFF" />
              <Text style={styles.refreshText}>Refresh Location</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.refreshButton} onPress={handleTestLocation}>
              <Ionicons name="bug" size={16} color="#FF9500" />
              <Text style={styles.refreshText}>Debug Location</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Map View */}
        <View style={styles.mapContainer}>
          <View style={styles.mapHeader}>
            <Text style={styles.mapTitle}>Current Location</Text>
            <View style={styles.locationIndicator}>
              <View style={[
                styles.indicatorDot, 
                { backgroundColor: currentLocation ? '#4CAF50' : '#F44336' }
              ]} />
              <Text style={styles.indicatorText}>
                {currentLocation ? 'Location Available' : 'Location Unavailable'}
              </Text>
            </View>
          </View>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: currentLocation?.latitude || CAMPUS_CENTER.latitude,
              longitude: currentLocation?.longitude || CAMPUS_CENTER.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            showsUserLocation={true}
            showsMyLocationButton={true}
            showsCompass={true}
            followsUserLocation={currentLocation ? true : false}
            userLocationPriority="high"
            userLocationUpdateInterval={5000}
            userLocationFastestInterval={2000}
            zoomEnabled={true}
            pitchEnabled={true}
            rotateEnabled={true}
            scrollEnabled={true}
            zoomTapEnabled={true}
            zoomControlEnabled={true}
            showsScale={true}
            showsBuildings={true}
            showsTraffic={true}
          >
            {/* Campus Center Marker */}
            <Marker
              coordinate={CAMPUS_CENTER}
              title="Campus Center"
              description="College Campus"
              pinColor="#007AFF"
            />
            
            {/* Campus Boundary Circle (500m radius) */}
            <Circle
              center={CAMPUS_CENTER}
              radius={500}
              strokeColor="#007AFF"
              strokeWidth={2}
              fillColor="rgba(0, 122, 255, 0.1)"
            />
            
            {/* Current Location Marker */}
            {currentLocation && (
              <Marker
                coordinate={{
                  latitude: currentLocation.latitude,
                  longitude: currentLocation.longitude,
                }}
                title="Your Location"
                description={`Current position\n${formatLocationData(currentLocation)}`}
                pinColor={getLocationStatus(currentLocation).isValid ? "#4CAF50" : "#F44336"}
                tracksViewChanges={false}
              >
                {/* Custom marker view for better visibility */}
                <View style={[
                  styles.customMarker,
                  { 
                    backgroundColor: getLocationStatus(currentLocation).isValid ? "#4CAF50" : "#F44336",
                    borderColor: getLocationStatus(currentLocation).isValid ? "#2E7D32" : "#C62828"
                  }
                ]}>
                  <View style={styles.markerDot} />
                  <View style={[
                    styles.markerPulse,
                    { backgroundColor: getLocationStatus(currentLocation).isValid ? "#4CAF50" : "#F44336" }
                  ]} />
                </View>
              </Marker>
            )}
          </MapView>
        </View>

        {/* Attendance Status */}
        <View style={styles.attendanceSection}>
          <Text style={styles.sectionTitle}>Your Attendance Status</Text>
          <View style={styles.statusCard}>
            <View style={styles.statusInfo}>
              <Text style={styles.statusLabel}>Current Status:</Text>
              <Text style={[styles.statusValue, { color: getStatusColor(attendanceStatus) }]}>
                {attendanceStatus}
              </Text>
            </View>
            {isAttendanceMarked && (
              <View style={styles.markedInfo}>
                <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
                <Text style={styles.markedText}>Attendance marked successfully</Text>
              </View>
            )}
          </View>
        </View>

        {/* Attendance Buttons */}
        {!isAttendanceMarked && (
          <View style={styles.attendanceButtons}>
            <Text style={styles.sectionTitle}>Mark Your Attendance</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.attendanceButton, { backgroundColor: '#4CAF50' }]}
                onPress={() => handleMarkAttendance('Present')}
              >
                <Ionicons name="checkmark-circle" size={24} color="#ffffff" />
                <Text style={styles.attendanceButtonText}>Present</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.attendanceButton, { backgroundColor: '#F44336' }]}
                onPress={() => handleMarkAttendance('Absent')}
              >
                <Ionicons name="close-circle" size={24} color="#ffffff" />
                <Text style={styles.attendanceButtonText}>Absent</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Attendance History */}
        <View style={styles.historySection}>
          <Text style={styles.sectionTitle}>Attendance History</Text>
          {attendanceHistory.length === 0 ? (
            <Text style={{ color: '#ccc', marginBottom: 12 }}>No attendance records yet.</Text>
          ) : (
            attendanceHistory.map((record, idx) => (
              <View key={idx} style={styles.historyItem}>
                <Ionicons
                  name={record.status === 'Present' ? 'checkmark-circle' : 'close-circle'}
                  size={18}
                  color={record.status === 'Present' ? '#4CAF50' : '#F44336'}
                  style={{ marginRight: 8 }}
                />
                <Text style={{ color: '#fff', marginRight: 8 }}>{record.status}</Text>
                <Text style={{ color: '#aaa', fontSize: 12 }}>{new Date(record.timestamp).toLocaleString()}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
      
      {/* Custom Alert Dialog */}
      <CustomAlert
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
        onDismiss={hideAlert}
      />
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
    customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 24,
    paddingTop: 30,
    paddingBottom: 15,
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
  classInfo: {
    marginBottom: 20,
  },
  className: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  studentCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#555555',
    justifyContent: 'center',
    alignItems: 'center',
  },
  studentDetails: {
    flex: 1,
  },
  studentName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  studentRoll: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 2,
  },
  studentDepartment: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    marginBottom: 2,
  },
  studentYear: {
    fontSize: 12,
    color: '#999999',
  },
  locationCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
  },
  locationText: {
    fontSize: 14,
    color: '#cccccc',
    marginBottom: 8,
  },
  coordinates: {
    fontSize: 12,
    color: '#999999',
    fontFamily: 'monospace',
    marginBottom: 8,
  },
  locationStatus: {
    fontSize: 12,
    color: '#cccccc',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  refreshButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  refreshText: {
    fontSize: 14,
    color: '#007AFF',
    marginLeft: 4,
  },
  testButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  testText: {
    fontSize: 14,
    color: '#FF9800',
    marginLeft: 4,
  },
  mapContainer: {
    marginBottom: 20,
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  mapTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  locationIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  indicatorText: {
    fontSize: 12,
    color: '#cccccc',
  },
  permissionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  permissionButtonText: {
    fontSize: 14,
    color: '#ffffff',
    marginLeft: 6,
    fontWeight: '500',
  },
  map: {
    height: 250,
    borderRadius: 12,
  },
  customMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  markerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff',
  },
  markerPulse: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    opacity: 0.3,
    transform: [{ scale: 1.5 }],
  },
  attendanceSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  statusCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  statusInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 16,
    color: '#cccccc',
  },
  statusValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  markedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#444444',
  },
  markedText: {
    fontSize: 14,
    color: '#4CAF50',
    marginLeft: 8,
  },
  attendanceButtons: {
    marginBottom: 20,
  },
  buttonContainer: {
    gap: 12,
  },
  attendanceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 12,
  },
  attendanceButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  historySection: {
    marginBottom: 20,
    marginTop: 20,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
});