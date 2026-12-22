/**
 * Cyber Terminal Engine 2.0
 * Features command history, autocomplete hints, chip shortcuts & custom commands
 * Updated: Jatin's Tier-3 to Top-Tier Engineering Philosophy & Systems Focus
 */
(function() {
  const terminalOut = document.getElementById('out');
  const terminalInput = document.getElementById('cmd');
  const terminalForm = document.getElementById('tf');
  const clearBtn = document.getElementById('term-clear-btn');
  
  if (!terminalOut || !terminalInput || !terminalForm) return;

  const history = [];
  let historyIndex = -1;

  const commands = {
    help: () => `
=== JATIN // TERMINAL COMMANDS ===
  <span class="term-out-key">about</span>       : Who is Jatin? Background & engineering mission
  <span class="term-out-key">philosophy</span>  : The "Tier-3 to Top-Tier" evidence-based thesis
  <span class="term-out-key">skills</span>      : Core competencies + Currently Learning stack
  <span class="term-out-key">projects</span>    : Showcase of C++, Backend, Distributed & AI systems
  <span class="term-out-key">resume</span>      : Open interactive ATS resume modal
  <span class="term-out-key">draw</span>        : Launch algorithmic whiteboard / scratchpad
  <span class="term-out-key">notes</span>       : Explore C++ DSA deep dive notes
  <span class="term-out-key">stats</span>       : Current metrics, contest cadence & outreach status
  <span class="term-out-key">contact</span>     : Direct email & communication channels
  <span class="term-out-key">matrix</span>      : Cyber glitch visual burst
  <span class="term-out-key">clear</span>       : Wipe terminal screen
  <span class="term-out-key">whoami</span>      : Current session inspector
`,

    about: () => `
<span class="term-out-success">NAME:</span> JATIN
<span class="term-out-success">ROLE:</span> 2nd-Year Computer Science & Applications (Specialization: AIML)
<span class="term-out-success">COLLEGE:</span> Baba Mastnath University (BMU Rohtak)
<span class="term-out-success">CORE FOCUS:</span> Backend & Distributed Systems Core + Deep AI/ML Specialization
<span class="term-out-success">ENGINEERING PHILOSOPHY:</span> "Evidence beats pedigree if the evidence is strong enough. Code you can run, verifiable contest ratings, and merged PRs beat credentials."
`,

    philosophy: () => `
<span class="term-out-cmd">[THE TIER-3 TO TOP-TIER THESIS]:</span>
- Coming from a tier-3 college is a pipeline access challenge, never a skill ceiling.
- The antidote: build deep, verifiable, self-built work that cannot be faked or copy-pasted.
- Sequential depth: Master C++ & memory foundations → Systems depth (OS/DBMS/LLD) → Backend core (Node/TS, PostgreSQL, Docker) → Distributed Systems (Kafka, Redis) → Dedicated AI/ML block.
`,

    skills: () => `
<span class="term-out-cmd">[CORE COMPETENCIES]:</span>
• Languages: C++ (Modern C++17/20, STL), C, Python, JavaScript / TypeScript
• Systems Fundamentals: Operating Systems (Threads, Concurrency, Virtual Memory), DBMS (PostgreSQL, Indexing), LLD (Design Patterns, SOLID)
• Problem Solving: C++ Data Structures & Algorithms, Codeforces weekly contests

<span class="term-out-key">[CURRENTLY LEARNING & EXPANDING]:</span>
• Backend Core: Node.js & TypeScript, Production REST APIs, PostgreSQL EXPLAIN ANALYZE
• Distributed Systems: Kafka / RabbitMQ event-driven streaming, Redis caching patterns & Redlock
• Cloud & Infra: Docker multi-stage builds, CI/CD with GitHub Actions, AWS basics
• AI/ML Specialization: Vector DBs (pgvector), Text Embeddings, End-to-End RAG Architectures
`,

    projects: () => `
<span class="term-out-key">1. Custom C++ Memory Profiler & Leak Detector</span> (Overrides new/delete, RAII)
<span class="term-out-key">2. CLI Hierarchical File Browser & Search</span> (C++, N-ary trees, Trie regex)
<span class="term-out-key">3. Multi-Threaded Banking System Simulator</span> (C++, Mutexes, Deadlock Prevention)
<span class="term-out-key">4. Distributed Log Ingestion Engine</span> (Node.js, TypeScript, PostgreSQL)
<span class="term-out-key">5. Multi-Tenant E-Commerce Core API</span> (JWT rotation, Redis, Docker)
<span class="term-out-key">6. Real-Time Streaming Analytics Platform</span> (Kafka, Redis, PostgreSQL)
<span class="term-out-key">7. Intelligent Document Search Engine (RAG)</span> (pgvector, Embeddings, LLM RAG)
<span class="term-out-success">Note: Each project is built progressively alongside deep curriculum milestones!</span>
`,

    resume: () => {
      if (window.resumeModal) {
        window.resumeModal.open();
        return `<span class="term-out-success">Opening interactive Resume Modal...</span>`;
      }
      return `Resume modal is ready in the navigation bar.`;
    },

    draw: () => {
      const drawSection = document.getElementById('whiteboard-section');
      if (drawSection) {
        drawSection.scrollIntoView({ behavior: 'smooth' });
        return `<span class="term-out-success">Navigating to Algorithmic Whiteboard...</span>`;
      }
      return `Whiteboard canvas is active.`;
    },

    whiteboard: () => commands.draw(),

    notes: () => {
      const notesSection = document.getElementById('notes');
      if (notesSection) {
        notesSection.scrollIntoView({ behavior: 'smooth' });
        return `<span class="term-out-success">Jumped to DSA Notes! Click any 'Read' card to inspect complete code.</span>`;
      }
      return `Notes are available in the DSA section.`;
    },

    stats: () => `
<span class="term-out-cmd">[ENGINEERING METRICS]:</span>
- Primary Languages: C++ (Systems/DSA), TypeScript, Python
- Problem Solving: Regular Codeforces Contests + LeetCode curated sheets
- Internship Applications: Active outreach starting early
- Open Source: Targeting quarterly merged PRs in backend & developer tools
- Status: 🟢 Available for Paid SDE Internships
`,

    contact: () => `
<span class="term-out-cmd">Email:</span> jatinjangra272@gmail.com (or click 'Copy Email' button)
<span class="term-out-cmd">GitHub:</span> https://github.com/jatinjangra123beep
<span class="term-out-cmd">LinkedIn:</span> https://linkedin.com/in/jatinjangra123beep
<span class="term-out-cmd">Nexora Startup:</span> https://www.instagram.com/nexora_engineeringx/
<span class="term-out-cmd">LeetCode:</span> https://leetcode.com/u/jatinjangra123beep
`,

    matrix: () => {
      document.body.style.filter = 'hue-rotate(90deg) contrast(1.2)';
      setTimeout(() => { document.body.style.filter = ''; }, 1200);
      if (window.cyberAudio) window.cyberAudio.playLaser();
      return `<span class="term-out-success">CYBER MATRIX GLITCH PROTOCOL INITIALIZED.</span>`;
    },

    whoami: () => `guest@visitor :: Authenticated with access to Jatin's Engineering OS v2.0`,
    
    sudo: () => `<span class="term-out-success">User is in the sudoers file. Production code deployment authorized.</span>`,

    date: () => new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'full', timeStyle: 'medium' }),

    clear: () => {
      terminalOut.innerHTML = '';
      return '';
    }
  };

  function executeCommand(rawCmd) {
    const q = rawCmd.trim().toLowerCase();
    if (!q) return;

    history.push(rawCmd);
    historyIndex = history.length;

    if (q === 'clear') {
      commands.clear();
      return;
    }

    const commandEntry = document.createElement('div');
    commandEntry.innerHTML = `<span class="term-out-cmd">$ ${escapeHTML(rawCmd)}</span>`;
    terminalOut.appendChild(commandEntry);

    const handler = commands[q];
    const responseEl = document.createElement('div');
    if (handler) {
      const output = handler();
      if (output) responseEl.innerHTML = output;
      if (window.cyberAudio) window.cyberAudio.playSuccess();
    } else {
      responseEl.innerHTML = `<span class="term-out-error">Command not recognized: '${escapeHTML(q)}'. Type <span class="term-out-key">help</span> for command list.</span>`;
      if (window.cyberAudio) window.cyberAudio.playBlip(300, 0.08);
    }
    terminalOut.appendChild(responseEl);
    terminalOut.scrollTop = terminalOut.scrollHeight;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
  }

  terminalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = terminalInput.value;
    terminalInput.value = '';
    executeCommand(val);
  });

  terminalInput.addEventListener('keydown', (e) => {
    if (window.cyberAudio) window.cyberAudio.playKey();

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0 && historyIndex > 0) {
        historyIndex--;
        terminalInput.value = history[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        terminalInput.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        terminalInput.value = '';
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = terminalInput.value.trim().toLowerCase();
      if (!current) return;
      const match = Object.keys(commands).find(c => c.startsWith(current));
      if (match) terminalInput.value = match;
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      commands.clear();
      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  }

  // Quick Command Chips
  document.querySelectorAll('.term-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        terminalInput.value = cmd;
        executeCommand(cmd);
      }
    });
  });

  window.terminalApp = { executeCommand };
})();
