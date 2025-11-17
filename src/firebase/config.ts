// src/firebase/config.ts
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCB6PJYhEWT99Mgeu3ZXar6Sf1bwMnDWtA",
  authDomain: "ledgerlink-f5000.firebaseapp.com",
  projectId: "ledgerlink-f5000",
  storageBucket: "ledgerlink-f5000.firebasestorage.app",
  messagingSenderId: "607452306562",
  appId: "1:607452306562:web:94b5a95353cd2baf62a89b",
};

export const app = initializeApp(firebaseConfig);
