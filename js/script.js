const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-open");
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const accordion = document.querySelector("[data-accordion]");

if (accordion) {
  accordion.querySelectorAll(".accordion-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const currentlyOpen = button.getAttribute("aria-expanded") === "true";

      accordion.querySelectorAll(".accordion-item button").forEach((item) => {
        item.setAttribute("aria-expanded", "false");
      });

      button.setAttribute("aria-expanded", String(!currentlyOpen));
    });
  });
}

const slider = document.querySelector("[data-testimonial-slider]");

if (slider) {
  const testimonials = Array.from(slider.querySelectorAll(".testimonial"));
  const controls = Array.from(slider.querySelectorAll("[data-slide]"));
  let activeIndex = 0;
  let timer;

  const showSlide = (index) => {
    activeIndex = index;
    testimonials.forEach((testimonial, testimonialIndex) => {
      testimonial.classList.toggle("active", testimonialIndex === index);
    });
    controls.forEach((control, controlIndex) => {
      control.classList.toggle("active", controlIndex === index);
    });
  };

  const startTimer = () => {
    timer = window.setInterval(() => {
      showSlide((activeIndex + 1) % testimonials.length);
    }, 6500);
  };

  controls.forEach((control) => {
    control.addEventListener("click", () => {
      window.clearInterval(timer);
      showSlide(Number(control.dataset.slide));
      startTimer();
    });
  });

  startTimer();
}

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((element) => revealObserver.observe(element));
} else {
  reveals.forEach((element) => element.classList.add("is-visible"));
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = contactForm.querySelector("[data-form-status]");
    status.textContent = "Thanks. This demo form is ready to connect to your preferred booking or email tool.";
    contactForm.reset();
  });
}
