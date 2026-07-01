// ================================
// Check Login
// ================================

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser) {

    alert("Please login first.");

    window.location.href = "Login.html";

}

// ================================
// Logout
// ================================

document.getElementById("logoutBtn").addEventListener("click", function () {

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "Login.html";

});

// ================================
// Save Resume
// ================================

document.getElementById("resumeForm").addEventListener("submit", function (event) {

    event.preventDefault();

    const resume = {

        fullName: document.getElementById("fullName").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value,

        address: document.getElementById("address").value,

        objective: document.getElementById("objective").value,

        college: document.getElementById("college").value,

        degree: document.getElementById("degree").value,

        cgpa: document.getElementById("cgpa").value,

        skills: document.getElementById("skills").value,

        projectTitle: document.getElementById("projectTitle").value,

        projectDescription: document.getElementById("projectDescription").value

    };

    // Save resume data
    localStorage.setItem("resumeData", JSON.stringify(resume));

    alert("Resume Saved Successfully!");

});