/**
 * Marzia Rahman Portfolio — Bilingual Switcher, Reveal Animations & AJAX Contact Form
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader 3D MR intro smooth dismiss
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('is-hidden'), 2650);
  }

  // 2. Gentle Scroll Fade-In Observer
  const revealItems = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Bilingual EN / BN Language Toggle
  let currentLang = localStorage.getItem('marzia_lang') || 'en';
  const langToggleBtn = document.getElementById('langToggleBtn');

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('marzia_lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-en][data-bn]').forEach((el) => {
      el.textContent = lang === 'bn' ? el.dataset.bn : el.dataset.en;
    });

    if (langToggleBtn) {
      langToggleBtn.textContent = lang === 'bn' ? 'EN / বাংলা' : 'BN / বাংলা';
    }
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'bn' : 'en');
    });
  }
  applyLanguage(currentLang);

  // 4. AJAX Contact Form Submission -> api/submit_contact.php
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitContactBtn');

  if (contactForm && formAlert && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      formAlert.className = 'd-none';

      const formData = new FormData(contactForm);
      const payload = {
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        subject: String(formData.get('subject') || '').trim(),
        message: String(formData.get('message') || '').trim(),
      };

      if (!payload.name || !payload.email || !payload.subject || !payload.message) {
        formAlert.className = 'alert alert-danger small py-2 mt-3';
        formAlert.textContent =
          currentLang === 'bn'
            ? 'অনুগ্রহ করে সব প্রয়োজনীয় ঘর পূরণ করুন।'
            : 'Please complete all required fields.';
        return;
      }

      submitBtn.disabled = true;
      try {
        const res = await fetch('api/submit_contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Submission failed.');
        }

        formAlert.className = 'alert alert-success small py-2 mt-3';
        formAlert.textContent =
          currentLang === 'bn'
            ? 'আপনার বার্তাটি সফলভাবে MySQL ডাটাবেজে সংরক্ষিত হয়েছে।'
            : data.message;
        contactForm.reset();
      } catch (err) {
        formAlert.className = 'alert alert-danger small py-2 mt-3';
        formAlert.textContent = err.message || 'Error submitting message.';
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
});
