// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAzZrTe_E5Fym7dNQgmN9fDw_O47CIliqA",
  authDomain: "project-5352105793132940634.firebaseapp.com",
  projectId: "project-5352105793132940634",
  storageBucket: "project-5352105793132940634.firebasestorage.app",
  messagingSenderId: "679579460758",
  appId: "1:679579460758:web:bc01780e5638e511678eb7",
  measurementId: "G-YH0S0SWPE5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
