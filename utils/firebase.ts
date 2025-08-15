import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import * as FirebaseAuth from 'firebase/auth';
import { getAuth, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: "AIzaSyDUhp__O5igyRIZHo1UvkNTrX35R-BBTNM",
  authDomain: "geoattendance-abc4b.firebaseapp.com",
  projectId: "geoattendance-abc4b",
  storageBucket: "geoattendance-abc4b.firebasestorage.app",
  messagingSenderId: "389344149996",
  appId: "1:389344149996:web:cdf254cac1d202216340c9",
  measurementId: "G-C2S2NH4Y16"
};

const app = initializeApp(firebaseConfig);

// Use persistent auth on native; fall back to default on web
export const auth =
  Platform.OS === 'web'
    ? getAuth(app)
    : initializeAuth(app, {
        // Use any to avoid type issues across firebase versions
        persistence: (FirebaseAuth as any).getReactNativePersistence(AsyncStorage),
      });

export const db = getFirestore(app);
