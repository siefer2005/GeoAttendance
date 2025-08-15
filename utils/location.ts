import * as Location from 'expo-location';
import { LocationData } from '../types';

// Campus center coordinates (provided)
export const CAMPUS_CENTER = {
  latitude: 23.192554,
  longitude: 79.992494,
  
};

// Campus boundaries (derived simple box around center; used only for debug helpers)
const CAMPUS_BOUNDARIES = {
  north: CAMPUS_CENTER.latitude + 0.01,
  south: CAMPUS_CENTER.latitude - 0.01,
  east: CAMPUS_CENTER.longitude + 0.01,
  west: CAMPUS_CENTER.longitude - 0.01,
};

// Maximum allowed distance from campus center (in meters)
export const MAX_DISTANCE_FROM_CAMPUS = 500;

export const requestLocationPermission = async (): Promise<boolean> => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === 'granted';
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return false;
  }
};

export const getCurrentLocation = async (): Promise<LocationData | null> => {
  try {
    console.log('Requesting current location...');
    
    // Check if location services are enabled
    const isEnabled = await Location.hasServicesEnabledAsync();
    if (!isEnabled) {
      console.error('Location services are disabled');
      return null;
    }

    const currentLocation = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });

    console.log('Location obtained:', {
      latitude: currentLocation.coords.latitude,
      longitude: currentLocation.coords.longitude,
      accuracy: currentLocation.coords.accuracy,
    });

    return {
      latitude: currentLocation.coords.latitude,
      longitude: currentLocation.coords.longitude,
      accuracy: currentLocation.coords.accuracy || undefined,
      timestamp: new Date(currentLocation.timestamp),
    };
  } catch (error) {
    console.error('Error getting current location:', error);
    return null;
  }
};

export const isWithinCampusBoundaries = (location: LocationData): boolean => {
  const { latitude, longitude } = location;
  
  const isWithin = (
    latitude >= CAMPUS_BOUNDARIES.south &&
    latitude <= CAMPUS_BOUNDARIES.north &&
    longitude >= CAMPUS_BOUNDARIES.west &&
    longitude <= CAMPUS_BOUNDARIES.east
  );

  console.log('Campus boundary check:', {
    userLocation: { latitude, longitude },
    campusBoundaries: CAMPUS_BOUNDARIES,
    isWithin,
  });

  return isWithin;
};

export const calculateDistanceFromCampus = (location: LocationData): number => {
  const { latitude, longitude } = location;
  
  // Haversine formula to calculate distance between two points
  const R = 6371e3; // Earth's radius in meters
  const φ1 = (CAMPUS_CENTER.latitude * Math.PI) / 180;
  const φ2 = (latitude * Math.PI) / 180;
  const Δφ = ((latitude - CAMPUS_CENTER.latitude) * Math.PI) / 180;
  const Δλ = ((longitude - CAMPUS_CENTER.longitude) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  const distance = R * c;

  console.log('Distance calculation:', {
    userLocation: { latitude, longitude },
    campusCenter: CAMPUS_CENTER,
    distance: `${distance.toFixed(2)}m`,
  });

  return distance;
};

export const isLocationValidForAttendance = (location: LocationData): boolean => {
  const distance = calculateDistanceFromCampus(location);
  return distance <= MAX_DISTANCE_FROM_CAMPUS;
};

export const formatLocationData = (location: LocationData): string => {
  return `Lat: ${location.latitude.toFixed(6)}, Lng: ${location.longitude.toFixed(6)}`;
};

export const getLocationStatus = (location: LocationData | null): {
  isValid: boolean;
  message: string;
  distance?: number;
} => {
  if (!location) {
    return {
      isValid: false,
      message: 'Location not available',
    };
  }

  const distance = calculateDistanceFromCampus(location);
  const isValid = distance <= MAX_DISTANCE_FROM_CAMPUS;

  console.log('Location status:', {
    isValid,
    distance: `${distance.toFixed(2)}m`,
    maxAllowed: `${MAX_DISTANCE_FROM_CAMPUS}m`,
  });

  return {
    isValid,
    message: isValid 
      ? `Within campus (${distance.toFixed(0)}m from center)`
      : `Too far from campus (${distance.toFixed(0)}m from center)`,
    distance,
  };
};

// Helper function to get campus information for debugging
export const getCampusInfo = () => {
  return {
    center: CAMPUS_CENTER,
    boundaries: CAMPUS_BOUNDARIES,
    maxDistance: MAX_DISTANCE_FROM_CAMPUS,
  };
};

// Test function to validate location setup
export const testLocationSetup = async () => {
  console.log('=== Location Setup Test ===');
  
  // Test 1: Check permissions
  const hasPermission = await requestLocationPermission();
  console.log('1. Location Permission:', hasPermission);
  
  // Test 2: Check if location services are enabled
  const isEnabled = await Location.hasServicesEnabledAsync();
  console.log('2. Location Services Enabled:', isEnabled);
  
  // Test 3: Get current location
  const location = await getCurrentLocation();
  console.log('3. Current Location:', location ? formatLocationData(location) : 'Failed to get location');
  
  // Test 4: Validate location if available
  if (location) {
    const status = getLocationStatus(location);
    console.log('4. Location Validation:', status);
  }
  
  // Test 5: Campus information
  const campusInfo = getCampusInfo();
  console.log('5. Campus Info:', campusInfo);
  
  console.log('=== End Location Test ===');
  
  return {
    hasPermission,
    isEnabled,
    location,
    campusInfo,
  };
}; 