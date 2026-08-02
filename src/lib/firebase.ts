import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCxR0IOPsAKI3nZRKTkRVvI4YES0rCRUtg",
  authDomain: "orvixq-app.firebaseapp.com",
  projectId: "orvixq-app",
  storageBucket: "orvixq-app.firebasestorage.app",
  messagingSenderId: "41610880237",
  appId: "1:41610880237:web:30f6bae2b5a4e1a6d858e4",
};

const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

export default app;