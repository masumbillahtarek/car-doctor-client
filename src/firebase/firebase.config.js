// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgHQamGeFMoMS4F47bfwsui8K_jQ2pAvE",
  authDomain: "car-doctor-client-47b6e.firebaseapp.com",
  projectId: "car-doctor-client-47b6e",
  storageBucket: "car-doctor-client-47b6e.firebasestorage.app",
  messagingSenderId: "434764751621",
  appId: "1:434764751621:web:3eeabd0f880e8f6e3dcd6c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth()
export default auth;