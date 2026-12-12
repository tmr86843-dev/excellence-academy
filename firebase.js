
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

import {
  getFirestore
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
export const db = getFirestore(app);

export async function ensureAnonymousLogin() {
  if (auth.currentUser) {
    return auth.currentUser;
  }

  const result = await signInAnonymously(auth);

  return result.user;
}

console.log("تم تشغيل Firebase بنجاح");
