import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Detect React Native vs Web without importing react-native on web
const isReactNative = typeof navigator !== 'undefined' && navigator.product === 'ReactNative';

const firebaseConfig = {
  apiKey: "AIzaSyBwefMFdTejNM_qirFoYyffzeTyXBwGhUs",
  authDomain: "tes1-1146d.firebaseapp.com",
  databaseURL: "https://tes1-1146d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tes1-1146d",
  storageBucket: "tes1-1146d.firebasestorage.app",
  messagingSenderId: "451184885044",
  appId: "1:451184885044:web:2492db73709855634cf961",
  measurementId: "G-WM2CN8P77C"
};

const app = initializeApp(firebaseConfig);

// Auth initialization per-platform
let auth: any;
if (isReactNative) {
  try {
    // RN-specific auth initialization with AsyncStorage persistence
    const { initializeAuth, getReactNativePersistence } = require('firebase/auth');
    const ReactNativeAsyncStorage = require('@react-native-async-storage/async-storage').default;
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch (e) {
    console.warn('RN auth init failed, falling back to browser persistence', e);
    const { browserLocalPersistence, getAuth, setPersistence } = require('firebase/auth');
    auth = getAuth(app);
    setPersistence(auth, browserLocalPersistence).catch((err: unknown) => {
      console.warn('Failed to set auth persistence', err);
    });
  }
} else {
  // Web: browser local persistence
  const { browserLocalPersistence, getAuth, setPersistence } = require('firebase/auth');
  auth = getAuth(app);
  setPersistence(auth, browserLocalPersistence).catch((err: unknown) => {
    console.warn('Failed to set auth persistence', err);
  });
}

export { auth };
export const firestore = getFirestore(app);