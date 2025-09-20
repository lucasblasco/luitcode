const introSection = document.querySelector(".intro-section");
const campaniesSection = document.querySelector(".campanies");
const form = document.querySelector("#contact");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.target === introSection) {
      const button = entry.target.querySelector("button");
      button.classList.add("shake-vertical");
    }

    if (entry.isIntersecting && entry.target === campaniesSection) {
      const tags = entry.target.querySelectorAll(".campanies__logo-box");
      tags.forEach((tag) => tag.classList.add("bounce-in-bottom"));
    }
  });
});

observer.observe(introSection);
observer.observe(campaniesSection);

function sendMail(e) {
  e.preventDefault();

  // console.log(response);
  // if (response.status == 200) {
  //   console.log("LO MANDOOO");
  //   resetForm();
  //   alert("¡Correo enviado correctamente!");
  // } else {
  //   console.log("NADAAA");
  //   output.innerHTML += "Error " + xhr.status + " occurred uploading your file.<br />";
  // }
}

form.addEventListener("submit", (event) => {
  // stop form submission
  event.preventDefault();

  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  var formData = new FormData();
  formData.append("firstName", firstName);
  formData.append("lastName", lastName);
  formData.append("email", email);
  formData.append("message", message);

  fetch("sendEmail.php", {
    method: "POST",
    body: formData,
  })
    .then((response) => response.text())
    .then((ok) => {
      if (ok) {
        resetForm();
        alert("Su consulta se envió correctamente");
      } else {
        alert("Ocurrió un errror al enviar el correo");
      }
    });
});

function resetForm() {
  document.getElementById("firstName").value = "";
  document.getElementById("lastName").value = "";
  document.getElementById("email").value = "";
  document.getElementById("message").value = "";
}
