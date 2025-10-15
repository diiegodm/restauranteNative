import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGZCrfroUUK6YW62fAMJ554V3ZYzX_cxI",
  authDomain: "tenedores-ddea2.firebaseapp.com",
  projectId: "tenedores-ddea2",
  storageBucket: "tenedores-ddea2.firebasestorage.app",
  messagingSenderId: "230792896507",
  appId: "1:230792896507:web:c07a4cec744e699a93755e"
};

// Initialize Firebase
export const fireBaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(fireBaseApp);
export { createUserWithEmailAndPassword };
