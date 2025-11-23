/*===== MENU SHOW =====*/
const showMenu = (toggleId, navId) => {
  const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("show");
    });
  }
};
showMenu("nav-toggle", "nav-menu");

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll(".nav__link");

function linkAction() {
  const navMenu = document.getElementById("nav-menu");
  // When we click on each nav__link, we remove the show-menu class
  navMenu.classList.remove("show");
}
navLink.forEach((n) => n.addEventListener("click", linkAction));

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollDown = window.scrollY;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight,
      sectionTop = current.offsetTop - 58,
      sectionId = current.getAttribute("id"),
      sectionsClass = document.querySelector(".nav__menu a[href*=" + sectionId + "]");

    if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
      sectionsClass.classList.add("active-link");
    } else {
      sectionsClass.classList.remove("active-link");
    }
  });
};
window.addEventListener("scroll", scrollActive);

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2000,
  delay: 200,
  //     reset: true
});

sr.reveal(".home__data, .about__img, .skills__subtitle, .skills__text", {});
sr.reveal(".home__img, .about__subtitle, .about__text, .skills__img", { delay: 400 });
sr.reveal(".home__social-icon", { interval: 200 });
sr.reveal(".skills__data, .work__img, .contact__input", { interval: 200 });

// Mailto form handler (opens user's email client)
document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const fromEmail = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const subject = `Pesan dari portfolio: ${name}`;
    const body = `Nama: ${name}%0D%0AEmail: ${fromEmail}%0D%0A%0D%0APesan:%0D%0A${encodeURIComponent(message)}`;

    // mailto url (your email)
    const mailTo = `mailto:chandracornelius13@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

    // open default mail client
    window.location.href = mailTo;
  });
});

/*===== DARK/LIGHT MODE TOGGLE =====*/
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    themeToggle.innerHTML = '<i class="bx bx-sun"></i>';
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.innerHTML = '<i class="bx bx-moon"></i>';
    localStorage.setItem("theme", "light");
  }
});

// Load tema yang tersimpan
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  themeToggle.innerHTML = '<i class="bx bx-sun"></i>';
}

/*===== TYPEWRITER EFFECT =====*/
const typewriter = document.getElementById('typewriter');
const words = ['Web Designer', 'FrontEnd Developer', 'Student'];
let wordIndex = 0;
let charIndex = 0;
let currentWord = '';
let isDeleting = false;

function type() {
  const word = words[wordIndex];

  if (isDeleting) {
    currentWord = word.substring(0, charIndex - 1);
    charIndex--;
  } else {
    currentWord = word.substring(0, charIndex + 1);
    charIndex++;
  }

  typewriter.textContent = currentWord;
  typewriter.style.color = 'var(--first-color)';

  if (!isDeleting && charIndex === word.length) {
    // Selesai ngetik satu kata → jeda 2 detik
    setTimeout(() => { isDeleting = true; type(); }, 2000);
    return;
  } else if (isDeleting && charIndex === 0) {
    // Selesai hapus → lanjut ke kata berikutnya
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  const typeSpeed = isDeleting ? 50 : 100;
  setTimeout(type, typeSpeed);
}

// Mulai efek setelah halaman selesai load
window.addEventListener('load', () => {
  setTimeout(type, 800);
});