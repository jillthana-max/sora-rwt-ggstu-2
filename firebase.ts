// Import the functions you need from the SDKs you need
// FIX: Use Firebase v9 compat imports to resolve module resolution errors.
import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC2OxPqwe2UsXw1whl8ymmswwsAHsSESec",
  authDomain: "sora-get-video.firebaseapp.com",
  projectId: "sora-get-video",
  storageBucket: "sora-get-video.firebasestorage.app",
  messagingSenderId: "774711583297",
  appId: "1:774711583297:web:0fc9cc3b091b1896e0dcc0",
  measurementId: "G-CLLG2M8MS0"
};

// Initialize Firebase
// FIX: Check if Firebase is already initialized to prevent errors.
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Initialize and export Firebase services
// FIX: Use v8 compat syntax to get auth, firestore, and provider.
export const auth = firebase.auth();
export const db = firebase.firestore();
export const googleProvider = new firebase.auth.GoogleAuthProvider();
