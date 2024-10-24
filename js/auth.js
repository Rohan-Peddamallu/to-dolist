// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD2MdweWveaKPSEYrIUTtHoZHrpDCgdzEM",
    authDomain: "todolist-ec508.firebaseapp.com",
    projectId: "todolist-ec508",
    storageBucket: "todolist-ec508.appspot.com",
    messagingSenderId: "1051420976082",
    appId: "1:1051420976082:web:a8e593dff066656fb75e0b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Initialize Firebase Authentication

// Handle form submission
const submit = document.getElementById('submit');
submit.addEventListener("click", function (event) {
    event.preventDefault(); // Prevent default form submission

    // Get user input values
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Create user with email and password
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            alert("Account created successfully!");
            window.location.href = "login.html";
            // You can redirect or perform other actions here
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            alert(errorMessage); // Display error message
        });
});
