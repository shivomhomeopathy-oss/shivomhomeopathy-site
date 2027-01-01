const phone = "+919820248548";
const whatsappUrl = "https://wa.me/919820248548?text=Hello%20Shivom%20Homoeopathy%20Clinic%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.";

function headerTemplate() {
  const page = location.pathname.split("/").pop() || "index.html";
  const active = (name) => page === name ? ' class="active" aria-current="page"' : "";
  return `
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="Shivom Homoeopathy Clinic home">
        <img src="assets/images/shivom-mark.jpg" width="512" height="512" alt="Shivom Homoeopathy Clinic logo">
        <span class="brand-text" aria-hidden="true">
          <strong>SHIVOM</strong>
          <span>HOMOEOPATHY CLINIC</span>
        </span>
      </a>
      <nav class="main-nav" id="main-navigation" aria-label="Primary navigation">
        <a href="index.html"${active("index.html")}>Home</a>
        <a href="about.html"${active("about.html")}>About Us</a>
        <a href="services.html"${active("services.html")}>Services</a>
        <a href="blog.html"${active("blog.html")}>Blog</a>
        <a href="gallery.html"${active("gallery.html")}>Gallery</a>
        <a href="contact.html"${active("contact.html")}>Contact Us</a>
      </nav>
      <div class="header-actions">
        <a class="btn btn-primary nav-appointment" href="contact.html">Book Appointment</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-navigation" aria-label="Open menu"><span aria-hidden="true">☰</span></button>
      </div>
    </div>
  </header>`;
}

function footerTemplate() {
  return `
  <footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <a class="brand footer-brand" href="index.html" aria-label="Shivom Homoeopathy Clinic home">
          <span class="brand-text">
            <strong>SHIVOM</strong>
            <span>HOMOEOPATHY CLINIC</span>
          </span>
        </a>
        <p>Classical homoeopathy and individualised care with Dr. Suchita Gautam (BHMS), Mira Road East, Thane.</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        <ul>
          <li><a href="about.html">About Us</a></li><li><a href="services.html">Services</a></li>
          <li><a href="blog.html">Health Blog</a></li><li><a href="gallery.html">Gallery</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
      <div>
        <h3>Services</h3>
        <ul>
          <li><a href="womens-wellness.html">Women's Wellness &amp; Preteens Health</a></li>
          <li><a href="child-homoeopathy.html">Homeopathic Care for Children</a></li>
          <li><a href="general-health-family-wellness.html">General Health &amp; Family Wellness</a></li>
        </ul>
      </div>
      <div>
        <h3>Contact</h3>
        <p><a href="tel:${phone}">+91 9820248548</a><br>
        Shop No. 5, Haria Dream Park, E Wing, Mira Road East, Thane – 401107</p>
        <h3>Follow Us</h3>
        <div class="footer-social" aria-label="Social media">
          <span class="footer-social-icon" role="img" aria-label="Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="instagram-dot" cx="17.5" cy="6.5" r="1"/></svg>
          </span>
          <span class="footer-social-icon" role="img" aria-label="YouTube">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect class="youtube-frame" x="2.5" y="5" width="19" height="14" rx="4"/><path class="youtube-play" d="M10 9v6l5-3z"/></svg>
          </span>
          <span class="footer-social-icon" role="img" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 5 0ZM.5 8h4v15h-4zM8 8h3.8v2.05h.05C12.38 8.92 14.14 7.5 16.72 7.5 22.16 7.5 23 11.08 23 15.72V23h-4v-6.45c0-1.54-.03-3.52-2.15-3.52-2.16 0-2.49 1.68-2.49 3.41V23H8z"/></svg>
          </span>
          <span class="footer-social-icon" role="img" aria-label="Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 8h3V4h-3c-3.31 0-5 1.98-5 5v2H6v4h3v9h4v-9h3.5l.5-4H13V9c0-.66.34-1 1-1z"/></svg>
          </span>
        </div>
      </div>
    </div>
    <div class="container footer-bottom">
      <small>© ${new Date().getFullYear()} Shivom Homoeopathy Clinic. All rights reserved.</small>
      <small><a href="privacy-policy.html">Privacy Policy</a> · <a href="disclaimer.html">Medical Disclaimer</a></small>
    </div>
  </footer>
  <div class="floating-actions" aria-label="Contact options">
    <a class="float-btn float-call" href="tel:${phone}" aria-label="Call Shivom Homoeopathy Clinic at +91 9820248548" title="Call +91 9820248548">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.36 11.36 0 0 0 3.56.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.56 1 1 0 0 1-.25 1.02z"/></svg>
    </a>
    <a class="float-btn float-whatsapp" href="${whatsappUrl}" target="_blank" rel="noopener" aria-label="Chat with Shivom Homoeopathy Clinic on WhatsApp at +91 9820248548" title="WhatsApp +91 9820248548">
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path class="whatsapp-outline" d="M16 3.5a12 12 0 0 0-10.2 18.3L4.5 28.5l6.9-1.8A12 12 0 1 0 16 3.5z"/><path class="whatsapp-phone" d="M11.3 9.2c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.8.1-1.2.6-.4.4-1.5 1.5-1.5 3.6s1.5 4.1 1.7 4.4c.2.3 2.9 4.7 7.1 6.4 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.8-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.8-.5l-2.6-1.3c-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.8-.7-3.4-2.2-1.3-1.2-2.2-2.6-2.4-3-.2-.4 0-.6.2-.8l.6-.7c.2-.2.3-.4.4-.6.1-.3.1-.5 0-.7z"/></svg>
    </a>
  </div>`;
}

document.querySelector("#site-header")?.insertAdjacentHTML("afterbegin", headerTemplate());
document.querySelector("#site-footer")?.insertAdjacentHTML("afterbegin", footerTemplate());

document.querySelectorAll(".faq-list").forEach((faqList) => {
  faqList.querySelectorAll("summary").forEach((summary) => {
    summary.addEventListener("click", () => {
      const question = summary.parentElement;
      if (!question || question.open) return;
      faqList.querySelectorAll("details[open]").forEach((openQuestion) => {
        if (openQuestion !== question) openQuestion.open = false;
      });
    });
  });
});

const reviewCarousel = document.querySelector(".review-carousel");
const reviewTrack = reviewCarousel?.querySelector(".review-track");
if (reviewCarousel && reviewTrack) {
  const reviewCount = reviewTrack.children.length;
  for (const card of Array.from(reviewTrack.children)) {
    const clone = card.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.inert = true;
    reviewTrack.append(clone);
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reviewIndex = 0;
  let reviewTimer;

  const advanceReviews = () => {
    const card = reviewTrack.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(reviewTrack).gap) || 0;
    reviewIndex += 1;
    reviewTrack.style.transform = `translateX(-${reviewIndex * (card.getBoundingClientRect().width + gap)}px)`;
  };

  const stopReviews = () => {
    window.clearInterval(reviewTimer);
    reviewTimer = undefined;
  };

  const startReviews = () => {
    if (!reducedMotion.matches && !reviewTimer) {
      reviewTimer = window.setInterval(advanceReviews, 3000);
    }
  };

  reviewTrack.addEventListener("transitionend", (event) => {
    if (event.target !== reviewTrack || reviewIndex < reviewCount) return;
    reviewTrack.style.transition = "none";
    reviewIndex = 0;
    reviewTrack.style.transform = "translateX(0)";
    reviewTrack.offsetHeight;
    reviewTrack.style.transition = "";
  });

  reviewCarousel.addEventListener("mouseenter", stopReviews);
  reviewCarousel.addEventListener("mouseleave", startReviews);
  reviewCarousel.addEventListener("focusin", stopReviews);
  reviewCarousel.addEventListener("focusout", (event) => {
    if (!reviewCarousel.contains(event.relatedTarget)) startReviews();
  });
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) stopReviews();
    else startReviews();
  });
  window.addEventListener("resize", () => {
    const card = reviewTrack.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(reviewTrack).gap) || 0;
    reviewTrack.style.transform = `translateX(-${reviewIndex * (card.getBoundingClientRect().width + gap)}px)`;
  });
  startReviews();
}

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
navToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navToggle.querySelector("span").textContent = open ? "×" : "☰";
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open menu");
    if (navToggle?.querySelector("span")) navToggle.querySelector("span").textContent = "☰";
  });
});

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const box = document.querySelector(".lightbox");
    const img = box?.querySelector("img");
    if (box && img) {
      img.src = item.dataset.full || item.querySelector("img").src;
      img.alt = item.querySelector("img").alt;
      box.classList.add("open");
      box.setAttribute("aria-hidden", "false");
    }
  });
});

document.querySelector(".lightbox-close")?.addEventListener("click", () => {
  const box = document.querySelector(".lightbox");
  box?.classList.remove("open");
  box?.setAttribute("aria-hidden", "true");
});

document.querySelector(".lightbox")?.addEventListener("click", (event) => {
  if (event.target.classList.contains("lightbox")) event.currentTarget.classList.remove("open");
});

const form = document.querySelector("#appointment-form");
const nameInput = form?.querySelector("#patient-name");
nameInput?.addEventListener("input", () => {
  nameInput.value = nameInput.value.replace(/[^\p{L}\p{M} .’'\-]/gu, "");
});

const phoneInput = form?.querySelector("#phone");
phoneInput?.addEventListener("input", () => {
  phoneInput.value = phoneInput.value.replace(/[^0-9]/g, "").slice(0, 15);
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const status = form.querySelector(".form-status");
  if (!form.checkValidity()) {
    status.textContent = "Please complete the required fields correctly.";
    status.className = "form-status error";
    status.style.display = "block";
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const phoneNumber = String(formData.get("phone") || "");
  const email = String(formData.get("email") || "").trim();
  const service = String(formData.get("service") || "");
  const message = String(formData.get("message") || "").trim();
  const whatsappMessage = [
    "Appointment Enquiry - Shivom Homoeopathy Clinic",
    `Name: ${name}`,
    `Phone: ${phoneNumber}`,
    `Email: ${email || "Not provided"}`,
    `Service: ${service}`,
    `Message: ${message}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/919820248548?text=${encodeURIComponent(whatsappMessage)}`;
  window.location.assign(whatsappUrl);
});
