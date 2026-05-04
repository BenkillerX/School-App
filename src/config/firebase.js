// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
   apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};
/*const firebaseConfig = {
  apiKey: "AIzaSyDQi-WTdrkU2UgcZHhZwT4d3Ga0wRN6lKY",
  authDomain: "learning-projects-53457.firebaseapp.com",
  projectId: "learning-projects-53457",
  storageBucket: "learning-projects-53457.firebasestorage.app",
  messagingSenderId: "966310347133",
  appId: "1:966310347133:web:6f97f89e068726bb134c14"
};*/

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const provider = new GoogleAuthProvider()