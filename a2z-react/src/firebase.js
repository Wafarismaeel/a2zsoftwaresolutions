import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase web config is public by design: access is controlled by firestore.rules.
// VITE_ variables, when set, override these values (e.g. for a test project).
const env = import.meta.env;
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'AIzaSyCFlkIUKiuZ4itgpzTeEm8iuy5e7zSD0Pk',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'a2zsoftwaresoln.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'a2zsoftwaresoln',
  appId: env.VITE_FIREBASE_APP_ID || '1:396649917000:web:dabd3695368a4ab0a2867d',
};

const app = initializeApp(config);

export const auth = getAuth(app);
export const db = getFirestore(app);
