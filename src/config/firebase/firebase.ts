// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfuERd6WChhQJl45piat4pBQ9ZmLp6u1E",
  authDomain: "eduquencher-dev.firebaseapp.com",
  projectId: "eduquencher-dev",
  storageBucket: "eduquencher-dev.firebasestorage.app",
  messagingSenderId: "272251996584",
  appId: "1:272251996584:web:83ed0cc10e5f57909e359d",
  measurementId: "G-9ZJXK24FJL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const analytics = getAnalytics(app);

export {auth}