function toggleMenu(id) {
  const table = document.getElementById(id);
  table.classList.toggle("show");
}

let form = document.querySelector(".contact-form");
form.addEventListener("submit", function (e) {e.preventDefault();
  const formData = {
    name: this.name.value,
    email: this.email.value,
    phone: this.phone.value,
    message: this.message.value,
  };
  localStorage.setItem('formSubmission', JSON.stringify(formData));
  alert("Your message has been saved");
});