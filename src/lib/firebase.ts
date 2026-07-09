import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getAuth, indexedDBLocalPersistence, browserLocalPersistence, connectAuthEmulator } from 'firebase/auth';
import { initializeFirestore, getFirestore, connectFirestoreEmulator } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAkgsuOh3Dmyi-iMoYO-llYoLF_RJ6Yb1c",
  authDomain: "gen-lang-client-0838257530.firebaseapp.com",
  projectId: "gen-lang-client-0838257530",
  storageBucket: "gen-lang-client-0838257530.firebasestorage.app",
  messagingSenderId: "326440519773",
  appId: "1:326440519773:web:1e1252e9c5c8189f89e5b4"
};

// Initialize App
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

// Initialize Auth
export const auth = getAuth(app);

// Initialize Firestore
// We specify the custom databaseId provided in firebase-applet-config.json if applicable
export const db = initializeFirestore(app, {}, "ai-studio-fanverseai-50c18150-9fbd-4e35-a891-f46563443fe2");
export { app };
