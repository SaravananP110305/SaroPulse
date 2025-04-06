// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDHllegymRbEroAKmcmjdTPh8rwM5dvsL8",
  authDomain: "bloodbankapp-1135.firebaseapp.com",
  projectId: "bloodbankapp-1135",
  storageBucket: "bloodbankapp-1135.firebasestorage.app",
  messagingSenderId: "171214123357",
  appId: "1:171214123357:web:cec5b8ea5ffc755b8038b4",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
