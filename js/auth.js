// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyD1eqMC1-_Q-kzTQAf9Ju-W6YODkkdA7T4",
    authDomain: "todo-a8896.firebaseapp.com",
    projectId: "todo-a8896",
    storageBucket: "todo-a8896.appspot.com",
    messagingSenderId: "83809827103",
    appId: "1:83809827103:web:bddae27357e88d8013582a",
    measurementId: "G-Y7PJ7MLYXE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);