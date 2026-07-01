// Select the form
const registerForm = document.getElementById("registerForm");

// When the user submits the form
registerForm.addEventListener("submit", function (event) {

    // Stop page refresh
    event.preventDefault();

    // Read values from the input fields
    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Validation - Empty Fields
    if (fullname === "" || email === "" || password === "" || confirmPassword === "") {
        alert("Please fill all the fields.");
        return;
    }

    // Password Match
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Get users from Local Storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check duplicate email
    const userExists = users.find(function(user){
        return user.email === email;
    });

    if(userExists){
        alert("Email already registered.");
        return;
    }

    // Create user object
    const newUser = {
        fullname: fullname,
        email: email,
        password: password
    };

    // Add user
    users.push(newUser);

    // Save to Local Storage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    // Redirect
    window.location.href = "Login.html";

});