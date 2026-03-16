import { initializeApp } from "firebase/app";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyASWmSCRrGQRqukvbsXfdCZMZkDq6JWmyw",
  authDomain: "misb-a9a94.firebaseapp.com",
  databaseURL: "https://misb-a9a94-default-rtdb.firebaseio.com",
  projectId: "misb-a9a94",
  storageBucket: "misb-a9a94.appspot.com",
  messagingSenderId: "1052479872942",
  appId: "1:1052479872942:web:9a407896967d3dc5aff23f"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);


const auth = getAuth();

export {
  auth, createUserWithEmailAndPassword
}