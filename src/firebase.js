import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCLM90rB-8hFR6-YySkbYPhD4T2j-T2oA4",
  authDomain: "kisan-alert-ai.firebaseapp.com",
  projectId: "kisan-alert-ai",
  storageBucket: "kisan-alert-ai.firebasestorage.app",
  messagingSenderId: "294870329930",
  appId: "1:294870329930:web:3d99c9a6e5fdf6a4a214b3",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);