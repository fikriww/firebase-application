# 🔧 Fix: Missing or insufficient permissions

## Error yang terjadi:
```
Uncaught Error: Missing or insufficient permissions
```

## Penyebab:
Firestore Security Rules belum diatur atau terlalu ketat.

## Solusi Cepat (Development):

### 1. Buka Firebase Console
1. Buka [Firebase Console](https://console.firebase.google.com)
2. Pilih project: **tes1-1146d**
3. Klik **Firestore Database** di sidebar kiri

### 2. Ubah Rules (Tab "Rules")
1. Klik tab **Rules** di atas
2. **Hapus semua** isi rules yang ada
3. **Copy-paste** rules berikut:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // DEVELOPMENT MODE: Allow all (30 hari)
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 16);
    }
  }
}
```

4. Klik **Publish** (tombol biru di atas)
5. Tunggu beberapa detik sampai rules aktif

### 3. Test Lagi
- Refresh browser (`Ctrl/Cmd + R`)
- Coba tambah mahasiswa lagi
- Seharusnya berhasil! ✅

---

## Solusi Production (Hanya user login):

Jika sudah siap production, gunakan rules ini:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Hanya user yang sudah login bisa akses
    match /students/{studentId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**Catatan:** Rules ini memastikan hanya user yang sudah login (authenticated) yang bisa read/write data students.

---

## Troubleshooting:

### Masih error setelah ubah rules?
1. **Clear cache browser**: `Ctrl/Cmd + Shift + R`
2. **Tunggu 30-60 detik** (rules perlu propagate)
3. **Cek Console Browser** (F12) untuk error detail

### Error: "request.auth is null"
- Berarti rules production aktif tapi user belum login
- Logout lalu login ulang
- Atau gunakan rules development di atas

### Collection 'students' belum ada?
- Tidak masalah! Collection otomatis dibuat saat first write
- Pastikan rules sudah allow write

---

## Quick Copy-Paste Rules:

### Development (Allow All - 30 hari):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2025, 12, 16);
    }
  }
}
```

### Production (Auth Required):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /students/{studentId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

---

**Setelah publish rules, refresh browser dan coba lagi!** 🚀
