
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyA6DnFp7WklbuArXuVxPT80eIJdIz1FHEw",
  authDomain: "xplayhub-f10db.firebaseapp.com",
  projectId: "xplayhub-f10db",
  storageBucket: "xplayhub-f10db.firebasestorage.app",
  messagingSenderId: "343723805138",
  appId: "1:343723805138:web:b06423ee59e5b03377600b",
  measurementId: "G-HL3JFS2JR6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
