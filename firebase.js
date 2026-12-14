import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCIIs0q_36UhqyvymNDbM55FO0EeMC0ZRE",
  authDomain: "excellence-academy-cefa1.firebaseapp.com",
  projectId: "excellence-academy-cefa1",
  storageBucket: "excellence-academy-cefa1.firebasestorage.app",
  messagingSenderId: "1056744237569",
  appId: "1:1056744237569:web:02a9564369c5fa2a002e00"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Keep previously read Firestore documents on this device and queue supported writes
// while offline. The queue syncs after connectivity returns.
let firestore;
try {
  firestore = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    })
  });
  console.log("Firestore persistent offline cache enabled");
} catch (error) {
  console.warn("Persistent Firestore cache unavailable; using standard cache:", error);
  firestore = getFirestore(app);
}
export const db = firestore;

export async function ensureAnonymousLogin() {
  if (auth.currentUser) return auth.currentUser;
  try {
    const result = await signInAnonymously(auth);
    return result.user;
  } catch (error) {
    console.error("تعذر تسجيل الدخول:", error);
    throw error;
  }
}

console.log("Firebase initialized");
