import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getMessaging } from "firebase/messaging";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: import.meta.env.VITE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_ID,
  measurementId: import.meta.env.VITE_MEASUREMENT_ID,
};

export const FirebaseApp = initializeApp(firebaseConfig);

export const FirebaseAuth = getAuth(FirebaseApp);

export const FirebaseDB = getFirestore(FirebaseApp);

export const FirebaseStorage = getStorage(FirebaseApp);

export const FirebaseAnalytics = getAnalytics(FirebaseApp);

export const FirebaseMessaging = getMessaging(FirebaseApp);

// export const FirebaseApp = initializeApp(firebaseConfig);

// export const FirebaseAuth = getAuth();
// connectAuthEmulator(FirebaseAuth, "http://127.0.0.1:9099");

// export const FirebaseDB = getFirestore();
// connectFirestoreEmulator(FirebaseDB, "127.0.0.1", 8081);

// export const FirebaseStorage = getStorage();

// export const FirebaseAnalytics = getAnalytics();

// export const FirebaseMessaging = getMessaging();
