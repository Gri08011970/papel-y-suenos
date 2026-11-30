// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBklfpcdvi7QtoNDAzx3FU7RqE9fRl-p2Q",
  authDomain: "papel-y-suenos.firebaseapp.com",
  projectId: "papel-y-suenos",
  storageBucket: "papel-y-suenos.firebasestorage.app",
  messagingSenderId: "764756327827",
  appId: "1:764756327827:web:7e79deaf4469a5df2c7c66"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);