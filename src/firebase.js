// Import the functions you need from the SDKs you need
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

export { auth, db, login, signup, logout, onAuthStateChanged };
