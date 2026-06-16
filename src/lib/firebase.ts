/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  query, 
  orderBy, 
  limit, 
  onSnapshot, 
  doc, 
  setDoc, 
  addDoc,
  updateDoc, 
  arrayUnion, 
  serverTimestamp, 
  getDocFromServer,
  deleteDoc
} from "firebase/firestore";
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize the Firebase App safely
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore
// CRITICAL: The app will break without specifying the custom firestoreDatabaseId if provisioned
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || "(default)");

// Standard allowed emails for Habib and Afiii
export const ALLOWED_EMAILS = [
  "akileshcse@gmail.com", // Habib
  "afiii@gmail.com",      // Afiii
  "afiii@love.com",
  "afiii.love.habib@gmail.com"
];

// Helper to determine role
export function getUserRole(email: string | null): "Habib" | "Afiii" | "Guest" {
  if (!email) return "Guest";
  const norm = email.toLowerCase().trim();
  if (norm === "akileshcse@gmail.com") return "Habib";
  if (norm.includes("afiii") || norm === "afiii@love.com" || norm === "afiii.love.habib@gmail.com") return "Afiii";
  return "Guest";
}

// ----------------------------------------------------
// Mandatory Security Error Handlers
// ----------------------------------------------------
export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path
  };
  console.error("Firestore Secure Error Captured: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate connection on boot (can be called on-demand, not executed directly on module load)
export async function testConnection() {
  try {
    const testDoc = doc(db, "_connection_test_", "ping");
    await getDocFromServer(testDoc);
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.warn("Firebase is offline. Check credentials.");
    }
  }
}
