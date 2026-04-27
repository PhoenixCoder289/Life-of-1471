// 1. We must import getFirestore here at the top!
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyCu_yGAETza7vySc3ZusbIZCzXTFDHKKH8",
  authDomain: "life-of-1471.firebaseapp.com",
  projectId: "life-of-1471",
  storageBucket: "life-of-1471.firebasestorage.app",
  messagingSenderId: "1016212707102",
  appId: "1:1016212707102:web:ef23feabcd646f58ae1b0f",
  measurementId: "G-3MYTVRXBW4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 2. Now this line will work perfectly
export const db = getFirestore(app);