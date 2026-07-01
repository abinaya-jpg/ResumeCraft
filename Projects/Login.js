// Select the form
const loginForm = document.getElementById("loginForm");

// Select password field and eye icon
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// ==========================
// Show / Hide Password
// ==========================
togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("bi-eye-slash-fill");
        togglePassword.classList.add("bi-eye-fill");

    } else {

        password.type = "password";

        togglePassword.classList.remove("bi-eye-fill");
        togglePassword.classList.add("bi-eye-slash-fill");

    }

});

// ==========================
// Login
// ==========================
loginForm.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user inputs
    const email = document.getElementById("email").value.trim();
    const passwordValue = document.getElementById("password").value;

    // Check empty fields
    if (email === "" || passwordValue === "") {

        alert("Please fill all the fields.");
        return;

    }

    // Read users from Local Storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Find matching user
    const validUser = users.find(function (user) {

        return user.email === email && user.password === passwordValue;

    });

    // Check login
    if (validUser) {

        // Save logged-in user
        localStorage.setItem("loggedInUser", JSON.stringify(validUser));

        alert("Login Successful!");

        // Redirect to Dashboard
        window.location.href = "Dashboard.html";

    } else {

        alert("Invalid Email or Password.");

    }

});