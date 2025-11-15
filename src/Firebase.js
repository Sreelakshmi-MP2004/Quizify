// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAepZNbaniAW7hd4d2Ie5I8ZrVnHnYOK40",
  authDomain: "react-quiz-app-471c7.firebaseapp.com",
  projectId: "react-quiz-app-471c7",
  storageBucket: "react-quiz-app-471c7.firebasestorage.app",
  messagingSenderId: "53376374664",
  appId: "1:53376374664:web:e2e5eeaa7e79ffe511cc3d",
  measurementId: "G-E9TNV2TFBH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// auth
// export const auth = getAuth(app);



