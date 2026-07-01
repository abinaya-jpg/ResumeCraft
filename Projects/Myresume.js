// Read Resume Data

const resume = JSON.parse(localStorage.getItem("resumeData"));

if(!resume){

    alert("No Resume Saved");

    window.location.href="Builder.html";

}

// Display Data

document.getElementById("fullName").innerText = resume.fullName;

document.getElementById("email").innerText = resume.email;

document.getElementById("phone").innerText = resume.phone;

document.getElementById("address").innerText = resume.address;

document.getElementById("objective").innerText = resume.objective;

document.getElementById("education").innerText =
resume.degree + " - " +
resume.college +
" (CGPA : " + resume.cgpa + ")";

document.getElementById("projectTitle").innerText =
resume.projectTitle;

document.getElementById("projectDescription").innerText =
resume.projectDescription;


// Skills

const skills = resume.skills.split(",");

const ul = document.getElementById("skills");

skills.forEach(function(skill){

    const li = document.createElement("li");

    li.innerText = skill.trim();

    ul.appendChild(li);

});