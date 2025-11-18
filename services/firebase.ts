import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration.
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  // IMPORTANT: Replace "xxxx" with your actual Firebase API key from your project settings.
  apiKey: "AIzaSyDid_lZrXvCKTT-dVcPZPXkIMySCUYXXyI",
  authDomain: "acroconnect-bb820.firebaseapp.com",
  projectId: "acroconnect-bb820",
  storageBucket: "acroconnect-bb820.appspot.com",
  messagingSenderId: "448418343604",
  appId: "1:448418343604:web:6be10f3a454900c3f785e1",
  measurementId: "G-3VD32JQPF4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Analytics (optional, but good for usage stats)
getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);