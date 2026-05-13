import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDfSmR5fpB1L3zrgFF282JzK_tVNcRWOYs",
  authDomain: "blinkthat-8fa6c.firebaseapp.com",
  projectId: "blinkthat-8fa6c",
  storageBucket: "blinkthat-8fa6c.firebasestorage.app",
  messagingSenderId: "211478817238",
  appId: "1:211478817238:web:8318faec4a4d98e391dc77",
  measurementId: "G-MF9B0YJ8HL"
};

// Initialize Firebase only if it hasn't been initialized already
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
