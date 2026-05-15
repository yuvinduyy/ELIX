document.addEventListener("DOMContentLoaded", () => {
  // Add scroll-triggered animations
  const fadeInElements = document.querySelectorAll(
    ".fact, .member, .footer-container div"
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.animation = "fadeIn 1.5s ease-in-out forwards";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  fadeInElements.forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });



  // Fun-facts hover animations
  const facts = document.querySelectorAll(".fact");
  facts.forEach((fact) => {
    fact.addEventListener("mouseenter", () => {
      fact.style.transform = "scale(1.1)";
    });
    fact.addEventListener("mouseleave", () => {
      fact.style.transform = "scale(1)";
    });
  });

  // Nav hover effect
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach((link) => {
    link.addEventListener("mouseover", () => {
      link.style.color = "#ffae00";
    });
    link.addEventListener("mouseout", () => {
      link.style.color = "#fff";
    });
  });

  const element = document.getElementById("explore-btn");
  const members = document.querySelector(".members");

  if (element && members) {
    element.addEventListener("click", () => {
      members.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  } else {
    console.error("Element or members not found.");
  }

  // Mobile menu toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinksMobile = document.querySelector(".nav-links");

  if (menuToggle && navLinksMobile) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("open");
      navLinksMobile.classList.toggle("active");
    });
  }
});
