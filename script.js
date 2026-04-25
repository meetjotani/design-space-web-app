// Basic smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
  } else {
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
  }

  lastScroll = currentScroll;
});

// Basic gallery filter (if filter buttons exist)
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    // Add active class to clicked button
    button.classList.add("active");

    const filterValue = button.getAttribute("data-filter");

    galleryItems.forEach((item) => {
      if (
        filterValue === "all" ||
        item.getAttribute("data-category") === filterValue
      ) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Simple contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // Basic validation
    if (!firstName || !lastName || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Thank you for contacting us!");
    contactForm.reset();
  });
}

// Newsletter form handling
const newsletterForms = document.querySelectorAll("form");

newsletterForms.forEach((form) => {
  if (form.querySelector('input[type="email"]') && !form.id) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const email = emailInput.value;

      if (email) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Subscribing...";
        submitBtn.disabled = true;

        setTimeout(() => {
          alert(
            "Thank you for subscribing! Welcome to the DesignSpace community.",
          );
          emailInput.value = "";
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }, 1000);
      }
    });
  }
});

// Mobile menu close on link click
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992) {
      navbarCollapse.classList.remove("show");
    }
  });
});

// Add active state to current page in navigation
const currentLocation = location.pathname.split("/").pop() || "index.html";
const navItems = document.querySelectorAll(".nav-link");

navItems.forEach((item) => {
  if (item.getAttribute("href") === currentLocation) {
    item.classList.add("active");
  } else {
    item.classList.remove("active");
  }
});

// Console welcome message
console.log(
  "%c Welcome to DesignSpace ",
  "background: #2c2c2c; color: #d4a574; font-size: 20px; padding: 10px;",
);
console.log(
  "%c Designed with passion and precision ",
  "color: #8b7355; font-size: 14px;",
);
