
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDlNtc3Ehp3o6_0kuMxSs1-eued6G9OtP8",
  authDomain: "appmovil2-58444.firebaseapp.com",
  projectId: "appmovil2-58444",
  storageBucket: "appmovil2-58444.firebasestorage.app",
  messagingSenderId: "203002210762",
  appId: "1:203002210762:web:df4628977f5ecab9dbc733"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
