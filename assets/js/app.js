// =============================
// Smooth scroll for nav links
// =============================
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {
    if (this.hash !== "") {
      e.preventDefault();
      const target = document.querySelector(this.hash);
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 70,
          behavior: "smooth"
        });
      }
    }
  });
});

// =============================
// Highlight active menu on scroll
// =============================
window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 80;
  document.querySelectorAll("section").forEach(section => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      document
        .querySelectorAll(".navbar .nav-link")
        .forEach(link => link.classList.remove("active"));

      let activeLink = document.querySelector(
        `.navbar .nav-link[href="#${section.id}"]`
      );
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

// =============================
// Gallery modal - show clicked image
// =============================
const galleryModal = document.getElementById("galleryModal");
if (galleryModal) {
  galleryModal.addEventListener("show.bs.modal", function (event) {
    let button = event.relatedTarget;
    let imgSrc = button.getAttribute("data-img");
    let modalImg = document.getElementById("galleryModalImg");
    modalImg.src = imgSrc;
  });
}

// =============================
// Contact Form AJAX with validation (includes OTP field)
// =============================
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const nameInput = contactForm.querySelector("[name='name']");
    const emailInput = contactForm.querySelector("[name='email']");
    const phoneInput = contactForm.querySelector("[name='phone']");
    const messageInput = contactForm.querySelector("[name='message']");
    const otpInput = contactForm.querySelector("[name='otp']");

    const phoneRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // ✅ Validations
    if (nameInput.value.trim() === "") {
      Swal.fire("Name Required", "Please enter your name.", "error");
      return;
    }
    if (!phoneRegex.test(phoneInput.value)) {
      Swal.fire("Invalid Phone", "Please enter a valid 10-digit phone number starting with 6-9.", "error");
      return;
    }
    if (!emailRegex.test(emailInput.value)) {
      Swal.fire("Invalid Email", "Please enter a valid email address.", "error");
      return;
    }
    if (otpInput.value.trim() !== "123456") { // demo OTP check
      Swal.fire("Invalid OTP", "Please enter the correct OTP (123456).", "error");
      return;
    }
    if (messageInput.value.trim() === "") {
      Swal.fire("Message Required", "Please enter your message.", "error");
      return;
    }

    // ✅ Show loading popup
    Swal.fire({
      title: "Sending...",
      text: "Please wait while we process your request.",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading()
    });

    let formData = new FormData(contactForm);

    try {
      let response = await fetch("api/contact.php", { method: "POST", body: formData });
      let result;
      try {
        result = await response.json();
      } catch {
        Swal.fire("Error", "Invalid server response.", "error");
        return;
      }

      if (result.status === "success") {
        Swal.fire("Message Sent!", result.message, "success");
        contactForm.reset();
      } else {
        Swal.fire("Error", result.message, "error");
      }
    } catch (err) {
      Swal.fire("Oops!", "Something went wrong. Please try again!", "error");
    }
  });
}

// =============================
// Reveal animations on scroll
// =============================
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  let windowHeight = window.innerHeight;
  let revealPoint = 100;

  revealElements.forEach(el => {
    let revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
