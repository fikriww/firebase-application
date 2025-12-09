
export interface Student {
  id?: string;
  name: string;
  nim: string;
  major?: string;
  email?: string;
  createdAt?: number;
}

const COLLECTION = 'students';

// Use web Firestore SDK for Expo Go compatibility
const firebaseWeb = require('./firebase-web');
const firestoreFns = require('firebase/firestore');
const firestoreModule = {
  firestore: firebaseWeb.firestore,
  collection: firestoreFns.collection,
  getDocs: firestoreFns.getDocs,
  addDoc: firestoreFns.addDoc,
  onSnapshot: firestoreFns.onSnapshot,
  query: firestoreFns.query,
  orderBy: firestoreFns.orderBy,
  doc: firestoreFns.doc,
  deleteDoc: firestoreFns.deleteDoc,
};

export async function fetchStudents(): Promise<Student[]> {
  if (firestoreModule.collection) {
    const studentsRef = firestoreModule.collection(firestoreModule.firestore, COLLECTION);
    const q = firestoreModule.query(studentsRef, firestoreModule.orderBy('createdAt', 'desc'));
    const snapshot = await firestoreModule.getDocs(q);
    return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() }));
  }
  const snap = await firestoreModule.firestore.collection(COLLECTION).orderBy('createdAt', 'desc').get();
  return snap.docs.map((d: any) => ({ id: d.id, ...d.data() }));
}

export async function addStudent(student: Omit<Student, 'id' | 'createdAt'>): Promise<string> {
  const data = {
    ...student,
    createdAt: Date.now(),
  };
  
  if (firestoreModule.collection) {
    const studentsRef = firestoreModule.collection(firestoreModule.firestore, COLLECTION);
    const ref = await firestoreModule.addDoc(studentsRef, data);
    return ref.id;
  }
  const ref = await firestoreModule.firestore.collection(COLLECTION).add(data);
  return ref.id;
}

export function watchStudents(cb: (students: Student[]) => void) {
  if (firestoreModule.collection) {
    const studentsRef = firestoreModule.collection(firestoreModule.firestore, COLLECTION);
    const q = firestoreModule.query(studentsRef, firestoreModule.orderBy('createdAt', 'desc'));
    return firestoreModule.onSnapshot(q, (snapshot: any) => {
      cb(snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() })));
    });
  }
  return firestoreModule.firestore
    .collection(COLLECTION)
    .orderBy('createdAt', 'desc')
    .onSnapshot((snapshot: any) => {
      cb(snapshot.docs.map((d: any) => ({ id: d.id, ...d.data() })));
    });
}

export async function deleteStudent(id: string): Promise<void> {
  if (firestoreModule.doc) {
    const docRef = firestoreModule.doc(firestoreModule.firestore, COLLECTION, id);
    await firestoreModule.deleteDoc(docRef);
    return;
  }
  await firestoreModule.firestore.collection(COLLECTION).doc(id).delete();
}
