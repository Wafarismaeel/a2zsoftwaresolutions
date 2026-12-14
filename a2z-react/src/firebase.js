import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Values come from .env.local (see .env.example)
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// null until the config is filled in, so the page still loads without it
export const db =
  config.apiKey && config.projectId ? getFirestore(initializeApp(config)) : null;
