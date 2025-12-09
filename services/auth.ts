
import { clearUser, getUser, setUser } from '@/storage/mmkv2';

export interface AuthUser {
  uid: string;
  email: string | null;
  token: string;
}

// Platform-specific auth modules
// Use web SDK for all platforms (Expo Go compatible); persistence via MMKV/AsyncStorage
const firebaseWeb = require('./firebase-web');
const firebaseAuth = require('firebase/auth');

const authModule = {
  auth: firebaseWeb.auth,
  signInWithEmailAndPassword: firebaseAuth.signInWithEmailAndPassword,
  createUserWithEmailAndPassword: firebaseAuth.createUserWithEmailAndPassword,
  signOut: firebaseAuth.signOut,
  onAuthStateChanged: firebaseAuth.onAuthStateChanged,
};

export async function signInWithEmail(email: string, password: string): Promise<AuthUser> {
  console.log('[auth] signInWithEmail start', email);
  const credential = await authModule.signInWithEmailAndPassword(authModule.auth, email, password);
  const token = await credential.user.getIdToken();
  const payload: AuthUser = { uid: credential.user.uid, email: credential.user.email, token };
  setUser(payload);
  console.log('[auth] signInWithEmail success payload stored');
  return payload;
}

export async function registerWithEmail(email: string, password: string): Promise<AuthUser> {
  console.log('[auth] registerWithEmail start', email);
  const credential = await authModule.createUserWithEmailAndPassword(authModule.auth, email, password);
  const token = await credential.user.getIdToken();
  const payload: AuthUser = { uid: credential.user.uid, email: credential.user.email, token };
  setUser(payload);
  console.log('[auth] registerWithEmail success payload stored');
  return payload;
}

export async function signOut(): Promise<void> {
  console.log('[auth] signOut');
  clearUser();
  await authModule.signOut(authModule.auth);
}

export function getStoredUser(): AuthUser | null {
  return getUser();
}

export function onAuthChanged(cb: (user: AuthUser | null) => void) {
  // Immediately emit stored user to avoid navigation flicker on native
  const initial = getStoredUser();
  cb(initial);

  const unsubscribe = authModule.onAuthStateChanged(authModule.auth, async (firebaseUser: any) => {
    if (firebaseUser) {
      const token = await firebaseUser.getIdToken();
      const payload: AuthUser = { uid: firebaseUser.uid, email: firebaseUser.email, token };
      setUser(payload);
      console.log('[auth] onAuthChanged -> logged in');
      cb(payload);
    } else {
      // Fallback to stored user (helps native when listener reports null incorrectly)
      const stored = getStoredUser();
      if (stored) {
        console.log('[auth] onAuthChanged -> using stored session');
        cb(stored);
      } else {
        clearUser();
        console.log('[auth] onAuthChanged -> logged out');
        cb(null);
      }
    }
  });
  return unsubscribe;
}
