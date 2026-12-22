/**
 * Interactive Resume Controller
 * Supports view modes, print/PDF export and clipboard summary
 * Updated for Jatin's Engineering Focus: Backend & Distributed Systems + Deep AI/ML
 */
(function() {
  const modal = document.getElementById('resume-modal');
  const openBtns = document.querySelectorAll('.open-resume-btn');
  const closeBtn = document.getElementById('close-resume-btn');
  const printBtn = document.getElementById('print-resume-btn');
  const copySummaryBtn = document.getElementById('copy-resume-summary-btn');

  function openResume() {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (window.cyberAudio) window.cyberAudio.playLaser();
  }

  function closeResume() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (window.cyberAudio) window.cyberAudio.playClick();
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResume();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeResume);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeResume();
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (window.cyberAudio) window.cyberAudio.playClick();
      window.print();
    });
  }

  if (copySummaryBtn) {
    copySummaryBtn.addEventListener('click', async () => {
      const summaryText = `JATIN - SDE Intern Aspirant (BMU Rohtak, 2nd Year CS AIML)
• Core Focus: Backend & Distributed Systems + Deep AI/ML Specialization
• Problem Solving: C++ (STL, 300+ LeetCode & Codeforces), Solid OS & DBMS Foundations
• Engineering Ethos: Provable, verifiable self-built systems beat pedigree every time
• Tech Stack: C++, TypeScript/Node.js, Python, PostgreSQL, Redis, Docker, Kafka, RAG
• Email: jatinjangra272@gmail.com | GitHub: github.com/jatinjangra123beep | Nexora: @nexora_engineeringx`;

      try {
        await navigator.clipboard.writeText(summaryText);
        if (window.toast) window.toast('Resume summary copied to clipboard!', '📋');
        if (window.cyberAudio) window.cyberAudio.playSuccess();
      } catch (err) {
        if (window.toast) window.toast('Failed to copy', '⚠️');
      }
    });
  }

  // Resume Tab Filtering
  document.querySelectorAll('.resume-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.resume-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const targetSection = btn.getAttribute('data-tab');

      document.querySelectorAll('.resume-section').forEach(sec => {
        if (targetSection === 'all' || sec.getAttribute('data-section') === targetSection) {
          sec.style.display = 'block';
        } else {
          sec.style.display = 'none';
        }
      });

      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  });

  window.resumeModal = {
    open: openResume,
    close: closeResume
  };
})();
