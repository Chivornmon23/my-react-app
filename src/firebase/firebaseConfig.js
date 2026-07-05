import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Replace this configuration with your own Firebase project configuration.
const firebaseConfig = {
  apiKey: "AIzaSyACBpau_M8V9nPbCiqNQyN_rs22SOAUjto",
  authDomain: "lab03-13a18.firebaseapp.com",
  projectId: "lab03-13a18",
  storageBucket: "lab03-13a18.firebasestorage.app",
  messagingSenderId: "369920612517",
  appId: "1:369920612517:web:94ae5475cfe54ef0a7154c",
  measurementId: "G-E9HP8R8CCP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Export Firestore
export { db };