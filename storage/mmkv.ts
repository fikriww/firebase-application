import { Platform } from 'react-native';

export const USER_KEY = 'auth_user';

type Backend = 'web-localStorage' | 'mmkv' | 'memory';

let backend: Backend = Platform.OS === 'web' ? 'web-localStorage' : 'memory';
let mmkv: any;
const mem = new Map<string, string>();

if (Platform.OS !== 'web') {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { MMKV } = require('react-native-mmkv');
    mmkv = new MMKV();
    backend = 'mmkv';
  } catch {
    console.warn('MMKV not available, falling back to in-memory storage');
    backend = 'memory';
  }
}

export const storage = {
  setString: (key: string, value: string) => {
    if (backend === 'web-localStorage') localStorage.setItem(key, value);
    else if (backend === 'mmkv') mmkv.set(key, value);
    else mem.set(key, value);
  },
  getString: (key: string): string | null => {
    if (backend === 'web-localStorage') return localStorage.getItem(key);
    if (backend === 'mmkv') return mmkv.getString(key) ?? null;
    return mem.get(key) ?? null;
  },
  delete: (key: string) => {
    if (backend === 'web-localStorage') localStorage.removeItem(key);
    else if (backend === 'mmkv') mmkv.delete(key);
    else mem.delete(key);
  },
  getBackend: (): Backend => backend,
};

export function setUser(user: unknown) {
  try {
    storage.setString(USER_KEY, JSON.stringify(user));
  } catch {}
}

export function getUser<T = any>(): T | null {
  try {
    const raw = storage.getString(USER_KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function clearUser() {
  storage.delete(USER_KEY);
}
