document.addEventListener('DOMContentLoaded', () => {
  // 1. Current Year in Footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Active Nav Link on Scroll
  const sections = document.querySelectorAll('main section[id]');
  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // 4. Pre-select Batch in Enquiry Form from Course Cards
  const courseButtons = document.querySelectorAll('.course-enquire-btn');
  const courseSelect = document.getElementById('courseSelect');
  const studentNameInput = document.getElementById('studentName');

  courseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const batch = btn.getAttribute('data-course');
      if (courseSelect && batch) {
        courseSelect.value = batch;
      }
      setTimeout(() => {
        if (studentNameInput) studentNameInput.focus();
      }, 350);
    });
  });

  // 5. Gallery Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });

  // 6. Gallery Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('figcaption');
      if (!lightbox || !lightboxImg || !img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCaption && caption) {
        lightboxCaption.textContent = caption.textContent;
      }
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // 7. Admission Enquiry Form Validation & Submission
  const enquiryForm = document.getElementById('enquiryForm');
  const formFeedback = document.getElementById('formFeedback');

  if (enquiryForm && formFeedback) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('studentName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const course = document.getElementById('courseSelect').value;
      const message = document.getElementById('message').value.trim();

      const digitsOnly = phone.replace(/\D/g, '');
      if (!name || digitsOnly.length < 10 || !course) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent =
          'Kripya student ka naam, 10 ankon ka mobile number aur class/batch chunein.';
        return;
      }

      const whatsappLines = [
        'Namaste Devesh Sir, UP Education Classes ke liye Admission Enquiry:',
        `Student Name: ${name}`,
        `Mobile Number: ${phone}`,
        `Class / Batch: ${course}`,
      ];
      if (message) {
        whatsappLines.push(`Message: ${message}`);
      }

      const whatsappUrl = `https://wa.me/917390854540?text=${encodeURIComponent(
        whatsappLines.join('\n')
      )}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = `Dhanyawad ${name}! Aapki enquiry Devesh Sir ke WhatsApp (7390854540) par bhejne ke liye taiyar hai. Agar WhatsApp apne aap na khule, to `;
      const waLink = document.createElement('a');
      waLink.href = whatsappUrl;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.style.textDecoration = 'underline';
      waLink.style.fontWeight = '700';
      waLink.textContent = 'yahan click karein';
      formFeedback.appendChild(waLink);
      formFeedback.appendChild(document.createTextNode('.'));
      enquiryForm.reset();
    });
  }
});
