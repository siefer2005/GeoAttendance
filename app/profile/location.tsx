import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useLocation } from '../../contexts/LocationContext';

export default function LocationSettings() {
  const { currentLocation, locationPermission, isLoading, setCurrentLocation, setLocationPermission, setIsLoading } = useLocation();
  const [locationEnabled, setLocationEnabled] = useState<boolean>(true);

  useEffect(() => {
    checkLocationPermission();
  }, []);

  const checkLocationPermission = async () => {
    const { status } = await Location.getForegroundPermissionsAsync();
    setLocationPermission(status === 'granted');
  };

  const requestLocationPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    setLocationPermission(status === 'granted');
    
    if (status === 'granted') {
      getCurrentLocation();
    } else {
      Alert.alert(
        'Permission Required',
        'Location permission is required for attendance marking. Please enable it in settings.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Settings', onPress: () => Location.requestForegroundPermissionsAsync() },
        ]
      );
    }
  };

  const getCurrentLocation = async () => {
    try {
      setIsLoading(true);
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });
      setCurrentLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy || undefined,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error getting location:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const locationSettings = [
    {
      title: 'Location Services',
      description: 'Enable location access for attendance marking',
      value: locationEnabled,
      onValueChange: setLocationEnabled,
      icon: 'location',
    },
    {
      title: 'High Accuracy',
      description: 'Use GPS for precise location tracking',
      value: true,
      onValueChange: () => {},
      icon: 'navigate',
    },
    {
      title: 'Background Location',
      description: 'Allow location access when app is in background',
      value: false,
      onValueChange: () => {},
      icon: 'location-outline',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header Info */}
        <View style={styles.headerSection}>
          <Ionicons name="location" size={48} color="#007AFF" />
          <Text style={styles.headerTitle}>Location Settings</Text>
          <Text style={styles.headerDescription}>
            Manage location permissions and settings for attendance marking
          </Text>
        </View>

        {/* Permission Status */}
        <View style={styles.permissionSection}>
          <View style={styles.permissionCard}>
            <View style={styles.permissionHeader}>
              <Ionicons 
                name={locationPermission ? "checkmark-circle" : "close-circle"} 
                size={24} 
                color={locationPermission ? "#4CAF50" : "#F44336"} 
              />
              <Text style={styles.permissionTitle}>
                {locationPermission ? 'Location Access Granted' : 'Location Access Required'}
              </Text>
            </View>
            <Text style={styles.permissionDescription}>
              {locationPermission 
                ? 'Your device can access location for attendance marking.'
                : 'Location permission is required to mark attendance within campus boundaries.'
              }
            </Text>
            {!locationPermission && (
              <TouchableOpacity style={styles.permissionButton} onPress={requestLocationPermission}>
                <Text style={styles.permissionButtonText}>Grant Permission</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Current Location */}
        {currentLocation && (
          <View style={styles.locationSection}>
            <Text style={styles.sectionTitle}>Current Location</Text>
            <View style={styles.locationCard}>
              <Text style={styles.locationText}>
                Latitude: {currentLocation.latitude.toFixed(6)}
              </Text>
              <Text style={styles.locationText}>
                Longitude: {currentLocation.longitude.toFixed(6)}
              </Text>
              {currentLocation.accuracy && (
                <Text style={styles.locationText}>
                  Accuracy: {currentLocation.accuracy.toFixed(1)}m
                </Text>
              )}
            </View>
          </View>
        )}

        {/* Location Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Location Settings</Text>
          {locationSettings.map((setting, index) => (
            <View key={index} style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name={setting.icon as any} size={24} color="#007AFF" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>{setting.title}</Text>
                  <Text style={styles.settingDescription}>{setting.description}</Text>
                </View>
              </View>
              <Switch
                value={setting.value}
                onValueChange={setting.onValueChange}
                trackColor={{ false: '#444444', true: '#007AFF' }}
                thumbColor={setting.value ? '#ffffff' : '#cccccc'}
              />
            </View>
          ))}
        </View>

        {/* Campus Information */}
        <View style={styles.campusSection}>
          <Text style={styles.sectionTitle}>Campus Information</Text>
          <View style={styles.campusCard}>
            <Text style={styles.campusTitle}>Jabalpur Engineering College</Text>
            <Text style={styles.campusDescription}>
              Attendance can only be marked within the campus boundaries (500m radius from campus center).
            </Text>
            <View style={styles.campusDetails}>
              <Text style={styles.campusDetail}>• Campus Center: 37.7885, -122.4075</Text>
              <Text style={styles.campusDetail}>• Maximum Distance: 500 meters</Text>
              <Text style={styles.campusDetail}>• GPS Accuracy Required: High</Text>
            </View>
          </View>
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
  permissionSection: {
    marginBottom: 24,
  },
  permissionCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 20,
  },
  permissionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  permissionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 12,
  },
  permissionDescription: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 16,
  },
  permissionButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  permissionButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  locationSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
  },
  locationCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  locationText: {
    fontSize: 14,
    color: '#cccccc',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  settingsSection: {
    marginBottom: 24,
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
  campusSection: {
    marginBottom: 30,
  },
  campusCard: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
  },
  campusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 8,
  },
  campusDescription: {
    fontSize: 14,
    color: '#cccccc',
    lineHeight: 20,
    marginBottom: 12,
  },
  campusDetails: {
    marginTop: 8,
  },
  campusDetail: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 4,
  },
}); 