// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";  
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEKQ9VJ6E3M9hM6s2Bakjx-FqKVWsrxvA",
  authDomain: "zakat-fitrah-system.firebaseapp.com",
  projectId: "zakat-fitrah-system",
  storageBucket: "zakat-fitrah-system.firebasestorage.app",
  messagingSenderId: "474058889186",  
  appId: "1:474058889186:web:c168f7862cf77258f3cbbb",
  measurementId: "G-6YWX3171Q5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);