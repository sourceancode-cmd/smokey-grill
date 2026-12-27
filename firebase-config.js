import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCGnuXsGZfxCck1gaHfTeDpphdRsD6xyRI",
  authDomain: "smoky-grill.firebaseapp.com",
  projectId: "smoky-grill",
  storageBucket: "smoky-grill.firebasestorage.app",
  messagingSenderId: "262412910169",
  appId: "1:262412910169:web:21a439e4f2c181fb0efb48"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);