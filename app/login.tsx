import { registerWithEmail, signInWithEmail } from '@/services/auth';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';

const firebaseErrorMap: Record<string, string> = {
  'auth/invalid-email': 'Format email tidak valid.',
  'auth/user-not-found': 'Pengguna tidak ditemukan.',
  'auth/wrong-password': 'Password salah.',
  'auth/email-already-in-use': 'Email sudah terdaftar.',
  'auth/weak-password': 'Password terlalu lemah (minimal 6 karakter).',
};

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRegister, setIsRegister] = useState(false);

  const emailValid = /.+@.+\..+/.test(email.trim());
  const passwordValid = password.length >= 6;
  const canSubmit = emailValid && passwordValid && !loading;

  function mapFirebaseError(message: string, code?: string) {
    if (code && firebaseErrorMap[code]) return firebaseErrorMap[code];
    const foundKey = Object.keys(firebaseErrorMap).find(k => message.includes(k));
    if (foundKey) return firebaseErrorMap[foundKey];
    return message;
  }

  async function handleSubmit() {
    if (!canSubmit) {
      setError('Periksa kembali email dan password.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (isRegister) {
        await registerWithEmail(email.trim(), password);
      } else {
        await signInWithEmail(email.trim(), password);
      }
        // Notify Android users and navigate to students list after successful auth
        if (Platform.OS === 'android') {
          ToastAndroid.show('Login berhasil, membuka halaman Students', ToastAndroid.SHORT);
        }
        router.replace('/(tabs)/students');
    } catch (e: any) {
      const friendly = mapFirebaseError(e.message, e.code);
      setError(friendly || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.root}>
      <View style={styles.card}>
        <Text style={styles.heading}>{isRegister ? 'Buat Akun Baru' : 'Masuk ke Akun'}</Text>
        <Text style={styles.subheading}>
          {isRegister ? 'Isi data di bawah untuk registrasi.' : 'Silakan login dengan kredensial Anda.'}
        </Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="nama@contoh.com"
            placeholderTextColor="#888"
            style={[styles.input, email && !emailValid && styles.inputError]}
            value={email}
            onChangeText={setEmail}
            returnKeyType="next"
          />
          {email && !emailValid && <Text style={styles.helperError}>Format email tidak valid</Text>}
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordWrapper}>
            <TextInput
              secureTextEntry={!showPassword}
              placeholder={isRegister ? 'Minimal 6 karakter' : '••••••••'}
              placeholderTextColor="#888"
              style={[styles.input, !passwordValid && password.length > 0 && styles.inputError, { flex: 1 }]}
              value={password}
              onChangeText={setPassword}
              returnKeyType="done"
            />
            <TouchableOpacity
              accessibilityRole="button"
              onPress={() => setShowPassword(s => !s)}
              style={styles.toggleEye}
            >
              <Text style={styles.toggleEyeText}>{showPassword ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>
          {password.length > 0 && !passwordValid && (
            <Text style={styles.helperError}>Minimal 6 karakter</Text>
          )}
        </View>

        {error && <Text style={styles.globalError}>{error}</Text>}

        <TouchableOpacity
          style={[styles.submitButton, !canSubmit && styles.submitDisabled]}
          onPress={handleSubmit}
          disabled={!canSubmit}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitText}>{isRegister ? 'DAFTAR' : 'MASUK'}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.switchButton}
          onPress={() => setIsRegister(r => !r)}
        >
          <Text style={styles.switchText}>
            {isRegister ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Daftar'}
          </Text>
        </TouchableOpacity>

        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Versi: {Platform.OS} | Data aman disimpan lokal.</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0d1117',
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#161b22',
    padding: 24,
    borderRadius: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 6,
  },
  subheading: {
    fontSize: 14,
    color: '#8b949e',
    marginBottom: 20,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#c9d1d9',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#0d1117',
    borderWidth: 1.5,
    borderColor: '#30363d',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#fff',
    fontSize: 16,
  },
  inputError: {
    borderColor: '#ff4d4f',
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleEye: {
    marginLeft: 8,
    backgroundColor: '#21262d',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  toggleEyeText: {
    fontSize: 16,
    color: '#c9d1d9',
  },
  helperError: {
    marginTop: 6,
    fontSize: 12,
    color: '#ff7b72',
  },
  globalError: {
    backgroundColor: '#ff4d4f20',
    borderColor: '#ff4d4f',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    color: '#ffb1b3',
    fontSize: 13,
    marginBottom: 12,
  },
  submitButton: {
    backgroundColor: '#238636',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  submitDisabled: {
    backgroundColor: '#30363d',
  },
  submitText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  switchButton: {
    marginTop: 18,
    alignItems: 'center',
    backgroundColor: '#21262d',
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  switchText: {
    color: '#58a6ff',
    fontSize: 14,
    fontWeight: '600',
  },
  footerInfo: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    color: '#6e7681',
  },
});
