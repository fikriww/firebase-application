# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## Firebase Auth + Firestore (Mahasiswa) - Cross Platform

### 🌐 Platform Support
Aplikasi ini mendukung **Web**, **Android**, dan **iOS** (opsional) dengan satu codebase:
- **Web**: Firebase JS SDK + localStorage
- **Mobile**: React Native Firebase + MMKV

### 1. Konfigurasi Firebase

#### A. Buat Project Firebase
1. Buka [Firebase Console](https://console.firebase.google.com)
2. Buat project baru atau pilih project yang ada
3. **Aktifkan Authentication**:
   - Authentication → Sign-in method → Email/Password → Enable
4. **Buat Firestore Database**:
   - Firestore Database → Create database → Start in **test mode** (untuk development)

#### B. Setup Web App (WAJIB untuk web)
1. Project Settings → Your apps → Add app → **Web** (`</>` icon)
2. Daftarkan app dengan nickname (contoh: "My App Web")
3. **Copy Firebase config** yang muncul
4. Paste ke file `services/firebase-web.ts` (sudah ada di project ini)
5. ✅ Config sudah ter-setup di project ini!

#### C. Setup Android (opsional, jika ingin run di Android)
1. Project Settings → Your apps → Add app → **Android**
2. Download `google-services.json`
3. Letakkan di `android/app/google-services.json`
4. Run: `npx expo prebuild` (jika belum)

#### D. Setup iOS (opsional, jika ingin run di iOS)
1. Project Settings → Your apps → Add app → **iOS**
2. Download `GoogleService-Info.plist`
3. Letakkan di `ios/<AppName>/GoogleService-Info.plist`
4. Run: `cd ios && pod install && cd ..`

### 2. Dependencies
Semua paket sudah ditambahkan di `package.json`:
- **Web**: `firebase` (Firebase JS SDK)
- **Mobile**: `@react-native-firebase/app`, `@react-native-firebase/auth`, `@react-native-firebase/firestore`, `react-native-mmkv`

### 3. Struktur File
```
services/
├── firebase-web.ts        → Firebase JS SDK config (WEB)
├── auth.ts                → Cross-platform auth (login, register, logout)
├── students.ts            → Cross-platform Firestore CRUD
storage/
└── mmkv.ts                → localStorage (web) + MMKV (mobile)
hooks/
└── use-auth.ts            → Auth state hook
app/
├── login.tsx              → Login & register screen
├── _layout.tsx            → Auth gate (tampilkan login jika belum auth)
└── (tabs)/
    └── students.tsx       → Daftar mahasiswa + form tambah
```

### 4. Koleksi Firestore `students`

#### Buat Collection Manual (Opsional)
Di Firebase Console → Firestore Database → Start collection:
- Collection ID: `students`
- Contoh dokumen pertama:
```json
{
  "name": "Budi Setiawan",
  "nim": "123456789",
  "major": "Informatika",
  "email": "budi@example.com",
  "createdAt": 1731715200000
}
```

**ATAU** langsung tambah data lewat form di app (otomatis membuat collection).

### 5. Cara Menjalankan

#### 🌐 Web (Recommended untuk development)
```bash
yarn web
# Buka http://localhost:8081 di browser
```

#### 📱 Android
```bash
npx expo prebuild          # Generate folder android/ (jika belum)
npx expo run:android       # Build & run di emulator/device
```

#### 🍎 iOS (Mac only)
```bash
npx expo prebuild                    # Generate folder ios/
cd ios && pod install && cd ..       # Install native dependencies
npx expo run:ios                     # Build & run di simulator
```

### 6. Alur Penggunaan

1. **Register/Login**:
   - Buka app → masukkan email & password
   - Klik "Daftar" (register) atau "Masuk" (login)
   - Data user otomatis disimpan ke localStorage (web) / MMKV (mobile)

2. **Tambah Mahasiswa**:
   - Setelah login → tab "Students"
   - Isi form: Nama, NIM, Jurusan, Email
   - Klik "Tambah"
   - Data langsung muncul di list (realtime listener)

3. **Logout**:
   - Klik tombol "Logout"
   - Otomatis kembali ke screen login

### 7. Firestore Security Rules

⚠️ **Untuk production**, ubah rules Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Hanya user yang login bisa baca/tulis students
    match /students/{studentId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 8. Troubleshooting

#### Web tidak muncul data?
- Cek Console Browser (F12) → lihat error
- Pastikan Firebase config di `services/firebase-web.ts` benar
- Cek Firestore rules: allow read/write

#### Android build error?
- Run: `npx expo prebuild --clean`
- Pastikan `google-services.json` ada di `android/app/`

#### iOS pod install error?
- **Skip iOS jika tidak diperlukan** (fokus ke web/Android)
- Atau fix dengan: `cd ios && pod deintegrate && pod install`

### 9. Tech Stack
- **Framework**: Expo + React Native + Expo Router
- **Auth**: Firebase Authentication
- **Database**: Cloud Firestore
- **Storage**: localStorage (web) / MMKV (mobile)
- **UI**: React Native core components

