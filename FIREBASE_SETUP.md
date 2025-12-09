# 🔥 Firebase Setup Guide

## ✅ Checklist Setup Firebase

### 1️⃣ Enable Authentication (Email/Password)
1. Buka [Firebase Console](https://console.firebase.google.com)
2. Pilih project: **tes1-1146d**
3. Klik **Authentication** di sidebar kiri
4. Tab **Sign-in method**
5. Klik **Email/Password**
6. Toggle **Enable** → Save

### 2️⃣ Create Firestore Database
1. Di Firebase Console, klik **Firestore Database**
2. Klik **Create database**
3. Pilih mode:
   - **Test mode** (untuk development) - rules terbuka 30 hari
   - **Production mode** (untuk production) - butuh auth
4. Pilih location: **asia-southeast1** (Singapore - terdekat)
5. Klik **Enable**

### 3️⃣ (Opsional) Tambah Data Test ke Firestore
1. Di Firestore Database → klik **Start collection**
2. Collection ID: `students`
3. Tambah dokumen pertama (auto-ID):
   ```
   name: "Budi Setiawan" (string)
   nim: "123456789" (string)
   major: "Informatika" (string)
   email: "budi@example.com" (string)
   createdAt: 1731715200000 (number)
   ```
4. Klik **Save**

**ATAU** skip step ini dan langsung tambah data lewat app!

### 4️⃣ Setup Firestore Security Rules (Production)

Untuk development, gunakan **test mode** (30 hari).

Untuk production, ubah rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Hanya user yang sudah login bisa akses students
    match /students/{studentId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

Cara apply rules:
1. Firestore Database → **Rules** tab
2. Paste rules di atas
3. Klik **Publish**

### 5️⃣ Test di Web

```bash
# Pastikan dev server running
yarn web

# Buka di browser
http://localhost:8081
```

**Flow testing:**
1. **Register akun baru**:
   - Email: `test@example.com`
   - Password: `password123`
   - Klik "Daftar"

2. **Tambah mahasiswa**:
   - Klik tab "Students"
   - Isi form: Nama, NIM, Jurusan, Email
   - Klik "Tambah"
   - Data langsung muncul di list!

3. **Logout & Login lagi**:
   - Klik "Logout"
   - Login dengan email & password yang sama
   - Data mahasiswa tetap ada (tersimpan di Firestore)

### 🔍 Troubleshooting

#### Error: "Missing or insufficient permissions"
- **Solusi**: Ubah Firestore rules ke test mode (allow read, write: if true)

#### Error: "Firebase: Error (auth/email-already-in-use)"
- **Solusi**: Email sudah terdaftar, gunakan email lain atau login

#### Data tidak muncul di list
- **Solusi**: Buka Console Browser (F12) → lihat error di Console tab
- Cek apakah collection `students` ada di Firestore

#### Web tidak bisa akses Firebase
- **Solusi**: Cek `services/firebase-web.ts` - pastikan config benar

### 📱 Next Steps (Opsional)

#### Run di Android
```bash
npx expo prebuild                # Generate android/
# Letakkan google-services.json di android/app/
npx expo run:android             # Build & run
```

#### Run di iOS (Mac only)
```bash
npx expo prebuild                       # Generate ios/
# Letakkan GoogleService-Info.plist di ios/<AppName>/
cd ios && pod install && cd ..          # Install pods
npx expo run:ios                        # Build & run
```

### 📊 Monitor Usage

Pantau penggunaan Firebase:
1. Firebase Console → **Usage and billing**
2. Lihat quota:
   - Authentication: 10k verifications/month (free)
   - Firestore: 50k reads, 20k writes/day (free)

---

## ✨ Fitur yang Sudah Tersedia

✅ Firebase Authentication (Email/Password)
✅ Login & Register
✅ Persist session (localStorage web / MMKV mobile)
✅ Firestore CRUD untuk mahasiswa
✅ Realtime updates (auto refresh saat data berubah)
✅ Cross-platform (Web + Android + iOS)
✅ Logout

## 🎯 Fitur Selanjutnya (Bisa Ditambah)

- [ ] Edit mahasiswa
- [ ] Hapus mahasiswa
- [ ] Search/filter mahasiswa
- [ ] Pagination
- [ ] Upload foto profil (Firebase Storage)
- [ ] Reset password
- [ ] Email verification

---

**Happy coding! 🚀**
