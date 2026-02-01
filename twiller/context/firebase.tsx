
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDxCJMYS9_D3PO7yQ0nxKjz4g6dmxtXWwQ",
    authDomain: "twiller-7de3f.firebaseapp.com",
    projectId: "twiller-7de3f",
    storageBucket: "twiller-7de3f.firebasestorage.app",
    messagingSenderId: "837710327783",
    appId: "1:837710327783:web:58ffd1e110806c276b1742"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export default app