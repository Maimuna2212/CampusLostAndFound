//config/firebaseConfig.ts
import {initializeApp} from "firebase/app";
import {getFirestore} from "firebase/firestore";

//own Firebase Code
const firebaseConfig = {
  apiKey: "AIzaSyCEjBwG7fppCZ5kGNPsZmbmCbsdNQcwqUI",
  authDomain: "campuslostandfound-b5838.firebaseapp.com",
  projectId: "campuslostandfound-b5838",
  storageBucket: "campuslostandfound-b5838.firebasestorage.app",
  messagingSenderId: "940718091991",
  appId: "1:940718091991:web:47111cc83f5c88223cca92"
};

//Initialize Firebase App
const app = initializeApp(firebaseConfig);

//Initialize and export Cloud Firestore Database instance
export const db = getFirestore(app);