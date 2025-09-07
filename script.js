// ====== HAMBURGER MENU ======
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".main-nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
});

// Close menu when a link is clicked (for mobile UX)
document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

// ====== LOGIN MODAL ======
const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeModalBtns = document.querySelectorAll(".close-modal");

loginBtn.addEventListener("click", () => {
  loginModal.setAttribute("aria-hidden", "false");
});

closeModalBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    loginModal.setAttribute("aria-hidden", "true");
  });
});

// Close modal if clicked outside content
loginModal.addEventListener("click", (e) => {
  if (e.target === loginModal) {
    loginModal.setAttribute("aria-hidden", "true");
  }
});

// ====== FOOTER YEAR ======
document.getElementById("year").textContent = new Date().getFullYear();
