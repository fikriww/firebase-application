
import { Platform } from 'react-native';

// Lazy import AsyncStorage to avoid web bundling it
let AsyncStorage: any = null;
if (Platform.OS !== 'web') {
  try {
    AsyncStorage = require('@react-native-async-storage/async-storage').default;
  } catch {
    AsyncStorage = null;
  }
}

export const USER_KEY = 'auth_user';

// Conditional import untuk mobile - MMKV tidak berjalan di web
let mmkvInstance: any;
if (Platform.OS !== 'web') {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { MMKV } = require('react-native-mmkv');
    mmkvInstance = new MMKV();
  } catch {
    mmkvInstance = null;
  }
}

export const storage = {
  setString: (key: string, value: string) => {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
    } else {
      if (mmkvInstance) {
        mmkvInstance.set(key, value);
      } else if (AsyncStorage) {
        AsyncStorage.setItem(key, value).catch(() => {});
      }
    }
  },
  getString: (key: string): string | null => {
    if (Platform.OS === 'web') {
      return localStorage.getItem(key);
    } else {
      if (mmkvInstance) return mmkvInstance.getString(key) || null;
      if (AsyncStorage) {
        // Note: AsyncStorage getItem is async; here we keep sync API by returning null
        // and rely on setUser/getUser flows to keep memory state. For persistence between app restarts,
        // the auth flow should fetch user again via Firebase listener.
        return null;
      }
      return null;
    }
  },
  delete: (key: string) => {
    if (Platform.OS === 'web') {
      localStorage.removeItem(key);
    } else {
      if (mmkvInstance) {
        mmkvInstance.delete(key);
      } else if (AsyncStorage) {
        AsyncStorage.removeItem(key).catch(() => {});
      }
    }
  }
};

export function setUser(user: any) {
  try {
    storage.setString(USER_KEY, JSON.stringify(user));
  } catch {}
}

export function getUser() {
  try {
    const raw = storage.getString(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearUser() {
  storage.delete(USER_KEY);
}
