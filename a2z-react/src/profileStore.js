import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './firebase.js';

export async function loadProfile(uid) {
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.data();
}

export function saveProfile(uid, { name, company, phone }) {
  return setDoc(doc(db, 'users', uid), { name, company, phone, updatedAt: serverTimestamp() });
}
