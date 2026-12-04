import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmV19q56zmecKE_8CAVVXt_uEWl_dAQik",
  authDomain: "osrs-pocket.firebaseapp.com",
  projectId: "osrs-pocket",
  storageBucket: "osrs-pocket.firebasestorage.app",
  messagingSenderId: "409417554384",
  appId: "1:409417554384:web:0ec136a228d30e404cc1d5",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
