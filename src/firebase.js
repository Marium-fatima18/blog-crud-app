// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, GithubAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBElbhGEQBqBJ_IXvBArTtQDfK63-T375k",
  authDomain: "blog-crud-app-48044.firebaseapp.com",
  projectId: "blog-crud-app-48044",
  storageBucket: "blog-crud-app-48044.firebasestorage.app",
  messagingSenderId: "253292087603",
  appId: "1:253292087603:web:2b47b1becfb8db1cdc1646",
  measurementId: "G-DT3NCL4XEC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db   = getFirestore(app);
 
export const googleProvider = new GoogleAuthProvider();
 
export const githubProvider = new GithubAuthProvider();
githubProvider.addScope('user:email');
githubProvider.setCustomParameters({ 'allow_signup': 'true' });
export const storage = getStorage(app);