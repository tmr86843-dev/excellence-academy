import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import {
  getAuth,
  signInAnonymously,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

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

// تسجيل دخول مجهول بهوية ثابتة
let loginPromise = null;

export async function ensureAnonymousLogin() {
  if (auth.currentUser) {
    return auth.currentUser;
  }

  if (!loginPromise) {
    loginPromise = new Promise((resolve, reject) => {
      let unsubscribe;

      unsubscribe = onAuthStateChanged(
        auth,
        async (user) => {
          unsubscribe();

          if (user) {
            resolve(user);
            return;
          }

          try {
            const result = await signInAnonymously(auth);
            resolve(result.user);
          } catch (error) {
            reject(error);
          }
        },
        (error) => {
          if (unsubscribe) unsubscribe();
          reject(error);
        }
      );
    }).finally(() => {
      loginPromise = null;
    });
  }

  return loginPromise;
}

console.log("تم الاتصال بإعدادات أكاديمية التفوق");
