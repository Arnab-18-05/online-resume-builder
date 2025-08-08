function generateResume() {
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const linkedin = document.getElementById('linkedin').value;
  const location = document.getElementById('location').value;
  const summary = document.getElementById('summary').value;
  const skills = document.getElementById('skills').value;
  const techSkills = document.getElementById('tech-skills').value;
  const degree = document.getElementById('degree').value;
  const institution = document.getElementById('institution').value;
  const dates = document.getElementById('dates').value;
  const certifications = document.getElementById('certifications').value;
  const projects = document.getElementById('projects').value;
  const languages = document.getElementById('languages').value;
  const hobbies = document.getElementById('hobbies').value;
  const declaration = document.getElementById('declaration').value;

  // Handle Profile Picture
  const picInput = document.getElementById('profile-pic');
  const previewPic = document.getElementById('preview-pic');
  if (picInput.files && picInput.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      previewPic.src = e.target.result;
      previewPic.style.display = 'block';
    };
    reader.readAsDataURL(picInput.files[0]);
  }

  // Output Resume HTML
  const output = document.getElementById('output');
  output.innerHTML = `
    <h3>${name}</h3>
    <p><strong>Phone:</strong> ${phone} | <strong>Email:</strong> ${email}</p>
    <p><strong>LinkedIn:</strong> ${linkedin} | <strong>Location:</strong> ${location}</p>

    <h4>Profile Summary</h4>
    <p>${summary}</p>

    <h4>Key Skills</h4>
    <p>${skills}</p>

    <h4>Technical Skills</h4>
    <p>${techSkills}</p>

    <h4>Education</h4>
    <p>${degree} - ${institution} (${dates})</p>

    <h4>Certifications & Courses</h4>
    <p>${certifications}</p>

    <h4>Projects or Publications</h4>
    <p>${projects}</p>

    <h4>Languages</h4>
    <p>${languages}</p>

    <h4>Hobbies</h4>
    <p>${hobbies}</p>

    <h4>Declaration</h4>
    <p>${declaration}</p>
  `;
}
