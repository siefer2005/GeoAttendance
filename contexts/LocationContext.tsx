import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LocationData } from '../types';

interface LocationContextType {
  currentLocation: LocationData | null;
  locationPermission: boolean;
  isLoading: boolean;
  setCurrentLocation: (location: LocationData | null) => void;
  setLocationPermission: (permission: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  updateLocationData: (data: Partial<LocationContextType>) => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};

interface LocationProviderProps {
  children: ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
  const [currentLocation, setCurrentLocation] = useState<LocationData | null>(null);
  const [locationPermission, setLocationPermission] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const updateLocationData = (data: Partial<LocationContextType>) => {
    if (data.currentLocation !== undefined) setCurrentLocation(data.currentLocation);
    if (data.locationPermission !== undefined) setLocationPermission(data.locationPermission);
    if (data.isLoading !== undefined) setIsLoading(data.isLoading);
  };

  return (
    <LocationContext.Provider 
      value={{ 
        currentLocation, 
        locationPermission, 
        isLoading, 
        setCurrentLocation, 
        setLocationPermission, 
        setIsLoading,
        updateLocationData 
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}; 