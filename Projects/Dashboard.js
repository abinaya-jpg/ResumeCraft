// Get logged-in user
const user = JSON.parse(localStorage.getItem("loggedInUser"));

// If no user is logged in, go back to Login page
if (!user) {
    alert("Please login first.");
    window.location.href = "Login.html";
}

// Show user's name
document.getElementById("welcomeMessage").innerHTML =
    "Welcome, " + user.fullname + " 👋";

// Logout
document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("loggedInUser");

    alert("Logged out successfully.");

    window.location.href = "Login.html";

});