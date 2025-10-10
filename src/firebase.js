// Import the functions you need from the SDKs you need
/*import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB3OdX4KyLn9KtQ0IKm6uVVc0R_z1JaF3A",
  authDomain: "netflix-clone-1be88.firebaseapp.com",
  projectId: "netflix-clone-1be88",
  storageBucket: "netflix-clone-1be88.appspot.com",
  messagingSenderId: "130587887525",
  appId: "1:130587887525:web:b2a435d80ddea350d3ca4c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Signup function
const signup = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Add user to Firestore
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      email,
      authProvider: "local",
      createdAt: new Date(),
    });
    
    toast.success("Account created successfully!");
    return user;
  } catch (error) {
    console.error("Signup error:", error);
    const errorMessage = error.code.split('/')[1]?.split('-').join(' ') || error.message;
    toast.error(errorMessage);
    throw error;
  }
};

// Login function
const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    toast.success("Logged in successfully!");
    return userCredential.user;
  } catch (error) {
    console.error("Login error:", error);
    const errorMessage = error.code.split('/')[1]?.split('-').join(' ') || error.message;
    toast.error(errorMessage);
    throw error;
  }
};

// Logout function
const logout = async () => {
  try {
    await signOut(auth);
    toast.success("Successfully logged out");
  } catch (error) {
    console.error("Logout error:", error);
    toast.error(error.message);
    throw error;
  }
};

export { auth, db, login, signup, logout, onAuthStateChanged };*/
// Firebase imports (kept for structure)
import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

// ❌ Firebase configuration removed intentionally
const firebaseConfig = {};

// ⚠️ Firebase not initialized (no connection)
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Mock Signup function
const signup = async (name, email, password) => {
  console.log("Signup called:", { name, email, password });
  toast.info("Signup functionality disabled (no Firebase connection).");
};

// Mock Login function
const login = async (email, password) => {
  console.log("Login called:", { email, password });
  toast.info("Login functionality disabled (no Firebase connection).");
};

// Mock Logout function
const logout = async () => {
  console.log("Logout called");
  toast.info("Logout functionality disabled (no Firebase connection).");
};

// Mock onAuthStateChanged
const mockOnAuthStateChanged = () => {
  console.log("Auth state change listener (no Firebase connection).");
};

export { auth, db, login, signup, logout, mockOnAuthStateChanged as onAuthStateChanged };


/*import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

// ✅ Firebase configuration now loaded from .env file
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Signup function
const signup = async (name, email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      email,
      authProvider: "local",
      createdAt: new Date(),
    });

    toast.success("Account created successfully!");
    return user;
  } catch (error) {
    console.error("Signup error:", error);
    const errorMessage = error.code.split('/')[1]?.split('-').join(' ') || error.message;
    toast.error(errorMessage);
    throw error;
  }
};

// Login function
const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    toast.success("Logged in successfully!");
    return userCredential.user;
  } catch (error) {
    console.error("Login error:", error);
    const errorMessage = error.code.split('/')[1]?.split('-').join(' ') || error.message;
    toast.error(errorMessage);
    throw error;
  }
};

// Logout function
const logout = async () => {
  try {
    await signOut(auth);
    toast.success("Successfully logged out");
  } catch (error) {
    console.error("Logout error:", error);
    toast.error(error.message);
    throw error;
  }
};

export { auth, db, login, signup, logout, onAuthStateChanged };*/


