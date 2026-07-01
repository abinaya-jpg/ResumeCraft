// Read Resume Data

const resume = JSON.parse(localStorage.getItem("resumeData"));

if(!resume){

    alert("No Resume Found");

    window.location.href="Builder.html";

}

// Display Data

document.getElementById("name").innerText = resume.fullName;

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

const skillList = resume.skills.split(",");

const ul = document.getElementById("skills");

skillList.forEach(function(skill){

    const li = document.createElement("li");

    li.innerText = skill.trim();

    ul.appendChild(li);

});


// Download PDF

document.getElementById("downloadBtn").addEventListener("click",function(){

    const resumeElement=document.getElementById("resume");

    html2pdf().from(resumeElement).save("Resume.pdf");

});