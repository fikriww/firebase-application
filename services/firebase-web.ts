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

// Auth initialization - use getAuth for both web and RN (persistence handled via MMKV/AsyncStorage in auth.ts)
const { getAuth } = require('firebase/auth');
const auth = getAuth(app);

export { app, auth };
export const firestore = getFirestore(app);