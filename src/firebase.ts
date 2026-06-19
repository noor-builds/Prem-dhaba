import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, onSnapshot, query, orderBy, limit } from "firebase/firestore";
import { getAuth, signInAnonymously } from "firebase/auth";

// Public Firebase Configuration from firebase-applet-config.json
const firebaseConfig = {
  projectId: "graphical-capsule-5szp9",
  appId: "1:1068591671559:web:dd21f229c36fe468e57da2",
  apiKey: "AIzaSyD3i_ydx5YfDkV2vlD3mVCb1iQpvhxYnnQ",
  authDomain: "graphical-capsule-5szp9.firebaseapp.com",
  databaseId: "ai-studio-12ef89ca-d07a-4de2-bba8-df532aa8ab23",
  storageBucket: "graphical-capsule-5szp9.firebasestorage.app",
  messagingSenderId: "1068591671559"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firestore with custom Database ID
export const db = getFirestore(app, firebaseConfig.databaseId);

// Initialize Firebase Auth
export const auth = getAuth(app);

export { collection, addDoc, getDocs, onSnapshot, query, orderBy, limit, signInAnonymously };
