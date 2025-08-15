import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface UserInfo {
  name: string;
  email: string;
  phone: string;
  department: string;
  studentId: string;
  year: string;
  semester: string;
  role: string;
  profileImage?: string | null;
}

interface UserContextType {
  userInfo: UserInfo;
  updateUserInfo: (newInfo: Partial<UserInfo>) => void;
  updateProfileImage: (imageUri: string | null) => void;
  resetUserInfo: () => Promise<void>;
}

const defaultUserInfo: UserInfo = {
  name: '',
  email: '',
  phone: '',
  department: '',
  studentId: '',
  year: '',
  semester: '',
  role: 'Student',
  profileImage: null,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userInfo, setUserInfo] = useState<UserInfo>(defaultUserInfo);

  const updateUserInfo = (newInfo: Partial<UserInfo>) => {
    setUserInfo(prev => ({ ...prev, ...newInfo }));
  };

  const updateProfileImage = (imageUri: string | null) => {
    setUserInfo(prev => ({ ...prev, profileImage: imageUri }));
  };

  // Load persisted profile on mount
  useEffect(() => {
    (async () => {
      try {
        const stored = await AsyncStorage.getItem('userProfile');
        if (stored) {
          const parsed = JSON.parse(stored);
          setUserInfo(prev => ({ ...prev, ...parsed }));
        }
      } catch (e) {
        // noop
      }
    })();
  }, []);

  const resetUserInfo = async () => {
    try {
      setUserInfo(defaultUserInfo);
      await AsyncStorage.removeItem('userProfile');
      await AsyncStorage.removeItem('isOnboarded');
      await AsyncStorage.removeItem('latestAttendance');
    } catch (e) {
      // noop
    }
  };

  return (
    <UserContext.Provider value={{ userInfo, updateUserInfo, updateProfileImage, resetUserInfo }}>
      {children}
    </UserContext.Provider>
  );
}; 