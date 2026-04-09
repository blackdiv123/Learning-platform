import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDn3I8HlD9US0YQCZfphrR-QX5cD0dbkjA",
  authDomain: "w3schools-6729b.firebaseapp.com",
  projectId: "w3schools-6729b",
  storageBucket: "w3schools-6729b.firebasestorage.app",
  messagingSenderId: "198960326668",
  appId: "1:198960326668:web:4b3b3500db5c5b38fbe629"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
