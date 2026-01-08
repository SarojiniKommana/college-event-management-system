import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Add these to your .env (Vite) as VITE_FIREBASE_... keys
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Log the resolved API key at runtime to help debug missing env vars in the browser
console.log('VITE_FIREBASE_API_KEY:', import.meta.env.VITE_FIREBASE_API_KEY);
if (!firebaseConfig.apiKey) {
  console.error('Missing VITE_FIREBASE_API_KEY — add it to .env.local and restart the dev server.');
}

const app = initializeApp(firebaseConfig as any);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
