// js/firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyAxRjl-FZrJWuaAp-zqYm9KQclR0qU1weg",
  authDomain: "login-user-d2f0f.firebaseapp.com",
  projectId: "login-user-d2f0f",
  storageBucket: "login-user-d2f0f.firebasestorage.app",
  messagingSenderId: "1024373071609",
  appId: "1:1024373071609:web:af8c7749194cedb4708c28"
};

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
