/**
 * Firebase Client SDK Initialization & Dual-Mode Firestore Abstraction
 * Project: SIH2026
 * Supports live Firebase or offline zero-dependency persistence
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, doc, getDoc, getDocs, setDoc, updateDoc, addDoc, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSySIH2026_demo_key_placeholder",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "sih2026.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "SIH2026",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "sih2026.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "102938475612",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:102938475612:web:a1b2c3d4e5f6g7h8i9j0",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-SIH2026DEMO"
};

let app;
let db;
let auth;
let isLiveFirebase = false;

try {
  // Only connect to live Firebase if valid key is set and not a placeholder
  if (firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('placeholder') && !firebaseConfig.apiKey.includes('demo')) {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    auth = getAuth(app);
    isLiveFirebase = true;
    console.log("Connected to live Firebase project: SIH2026");
  } else {
    console.info("Using BhoomiDrishti High-Fidelity Local Persistence (dual-mode active for SIH2026).");
  }
} catch (error) {
  console.warn("Firebase initialization skipped, fallback mode active:", error.message);
}

export { app, db, auth, isLiveFirebase, firebaseConfig };
