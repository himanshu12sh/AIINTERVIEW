"use client"
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "interview-e59b8.firebaseapp.com",
  projectId: "interview-e59b8",
  storageBucket: "interview-e59b8.firebasestorage.app",
  messagingSenderId: "536914454494",
  appId: "1:536914454494:web:f74c4bc154bd7ddbc01f4f"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider();

export {auth,provider} 