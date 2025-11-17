// src/firebase/db.ts

import {
  getFirestore,
  collection,
  doc,
  setDoc,
} from "firebase/firestore";
import { app } from "./config";

// ----------------------------------------
// Initialize Firestore
// ----------------------------------------
export const db = getFirestore(app);

// ----------------------------------------
// Save BUSINESS profile
// ----------------------------------------
export async function saveBusinessProfile(uid: string, data: any) {
  try {
    const ref = doc(collection(db, "businesses"), uid);
    await setDoc(ref, data, { merge: true });
    console.log("Business profile saved:", uid);
  } catch (error) {
    console.error("Error saving business profile:", error);
    throw error;
  }
}

// ----------------------------------------
// Save ACCOUNTANT / CPA profile
// ----------------------------------------
export async function saveAccountantProfile(uid: string, data: any) {
  try {
    const ref = doc(collection(db, "accountants"), uid);
    await setDoc(ref, data, { merge: true });
    console.log("Accountant profile saved:", uid);
  } catch (error) {
    console.error("Error saving accountant profile:", error);
    throw error;
  }
}
