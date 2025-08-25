AOS.init({ duration: 1000, once: true });

// Navbar Active
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.remove("text-indigo-600", "font-bold");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("text-indigo-600", "font-bold");
    }
  });
});

// Hamburger
const btn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
let open = false;

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
  open = !open;
  const spans = btn.querySelectorAll("span");
  if (open) {
    spans[0].classList.add("rotate-45", "translate-y-2");
    spans[1].classList.add("opacity-0");
    spans[2].classList.add("-rotate-45", "-translate-y-2");
    btn.classList.remove("group");
  } else {
    spans[0].classList.remove("rotate-45", "translate-y-2");
    spans[1].classList.remove("opacity-0");
    spans[2].classList.remove("-rotate-45", "-translate-y-2");
    btn.classList.add("group");
  }
});

// WhatsApp Contact
document.getElementById("whatsappForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const phoneNumber = "6283866096623";
  const text = `Halo, saya ${name} (${email}) ingin menghubungi:\n${message}`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});
