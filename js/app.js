/**
 * Main Application Orchestrator
 * Micro-interactions, 3D card tilt, toasts, sound triggers, and event bindings
 */
(function() {
  // Global Toast Function
  const toastContainer = document.getElementById('toast-container');
  window.toast = function(message, icon = '⚡') {
    if (!toastContainer) return;
    const toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toastEl);

    // Trigger animation
    requestAnimationFrame(() => {
      toastEl.classList.add('show');
    });

    setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => toastEl.remove(), 350);
    }, 3200);
  };

  // Date and Year
  const dateEl = document.getElementById('date');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 60-Second Recruiter Mode Toggle
  const recruiterToggleBtn = document.getElementById('recruiter-toggle-btn');
  const recruiterExitBtn = document.getElementById('recruiter-exit-btn');

  function setRecruiterMode(enabled) {
    document.body.classList.toggle('recruiter-mode', enabled);
    if (recruiterToggleBtn) {
      recruiterToggleBtn.innerHTML = enabled ? '<span>✓</span> 60s MODE: ON' : '<span>⚡</span> 60s RECRUITER';
      recruiterToggleBtn.setAttribute('aria-pressed', String(enabled));
    }
    if (enabled) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.toast) window.toast('60-Second Recruiter View enabled — Top 3 projects & Resume ready!', '⚡');
      if (window.cyberAudio) window.cyberAudio.playSuccess();
    } else {
      if (window.toast) window.toast('Full Portfolio View restored', '🌐');
      if (window.cyberAudio) window.cyberAudio.playBlip(520, 0.04);
    }
  }

  if (recruiterToggleBtn) {
    recruiterToggleBtn.addEventListener('click', () => {
      setRecruiterMode(!document.body.classList.contains('recruiter-mode'));
    });
  }
  if (recruiterExitBtn) {
    recruiterExitBtn.addEventListener('click', () => setRecruiterMode(false));
  }

  // Audio SFX Toggle
  const sfxToggleBtn = document.getElementById('sfx-toggle-btn');
  if (sfxToggleBtn && window.cyberAudio) {
    function updateSfxButton(enabled) {
      sfxToggleBtn.innerHTML = enabled ? '<span>🔊</span> SFX: ON' : '<span>🔇</span> SFX: OFF';
      sfxToggleBtn.style.color = enabled ? 'var(--lime)' : '#94a3b8';
    }
    updateSfxButton(window.cyberAudio.enabled);

    sfxToggleBtn.addEventListener('click', () => {
      const state = window.cyberAudio.toggle();
      updateSfxButton(state);
      window.toast(state ? 'Sound effects enabled' : 'Sound effects muted', state ? '🔊' : '🔇');
      if (state) window.cyberAudio.playSuccess();
    });
  }

  // Copy Email Buttons
  document.querySelectorAll('.copy-email-trigger').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-email') || 'jatinjangra272@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        const originalText = btn.textContent;
        btn.textContent = '✓ Email Copied!';
        if (window.toast) window.toast(`Copied ${email} to clipboard!`, '📫');
        if (window.cyberAudio) window.cyberAudio.playSuccess();
        setTimeout(() => { btn.textContent = originalText; }, 2200);
      } catch (e) {
        window.location.href = 'mailto:' + email;
      }
    });
  });

  // Contact Form Submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        window.toast('Please fill in all fields!', '⚠️');
        if (window.cyberAudio) window.cyberAudio.playBlip(300, 0.05);
        return;
      }

      window.toast(`Thanks ${name}! Opening mail client...`, '🚀');
      if (window.cyberAudio) window.cyberAudio.playSuccess();

      const mailtoUrl = `mailto:jatinjangra272@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}`;
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 500);

      contactForm.reset();
    });
  }

  // 3D Tilt Effect on Interactive Cards (desktop/pointer devices only)
  const canHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
  const tiltCards = document.querySelectorAll('.tilt-card');
  if (canHover) {
    tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6; // max 6 deg
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
    });
  }

  // Generic Button Sound Effects
  document.querySelectorAll('button, .btn, .bar nav a, .links a').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (window.cyberAudio) window.cyberAudio.playBlip(900, 0.02);
    });
    el.addEventListener('click', () => {
      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  });

  // Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    // Esc closes any open modal
    if (e.key === 'Escape') {
      if (window.resumeModal) window.resumeModal.close();
      if (window.notesApp) window.notesApp.close();
      if (window.projectApp) window.projectApp.close();
    }

    // Ctrl + K or / to jump to terminal
    if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA')) {
      e.preventDefault();
      const cmdInput = document.getElementById('cmd');
      if (cmdInput) {
        cmdInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        cmdInput.focus();
        if (window.toast) window.toast('Terminal focused. Type help or resume', '💻');
        if (window.cyberAudio) window.cyberAudio.playLaser();
      }
    }
  });

  // Scroll to Top
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Cyber Hologram Avatar Interactivity
  const heroAvatar = document.getElementById('hero-avatar');
  if (heroAvatar) {
    heroAvatar.addEventListener('click', () => {
      if (window.cyberAudio) window.cyberAudio.playLaser();
      heroAvatar.style.transform = 'scale(1.12) rotate(3deg)';
      setTimeout(() => {
        heroAvatar.style.transform = '';
      }, 400);
      if (window.toast) window.toast('Hologram Verified: JATIN // Systems & AIML Operator ⚡', '👤');
    });
  }

  // Welcome Toast
  setTimeout(() => {
    if (window.toast) window.toast('Welcome to Jatin\'s Cyber Portfolio v2.0', '⚡');
  }, 600);
})();
