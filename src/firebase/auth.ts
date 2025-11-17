// src/firebase/auth.ts
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "firebase/auth";

import { app } from "./config";

// Main auth object
export const auth = getAuth(app);

// Providers
export const googleProvider = new GoogleAuthProvider();

// Google login
export const signInWithGoogle = () => {
  return signInWithPopup(auth, googleProvider);
};

// Email signup
export const emailSignUp = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Email login
export const emailLogin = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Logout
export const logout = () => {
  return signOut(auth);
};

// Auth watcher
export const authStateListener = (callback: (user: any) => void) => {
  return onAuthStateChanged(auth, callback);
};
