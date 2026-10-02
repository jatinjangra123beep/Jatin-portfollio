/**
 * Projects Engine & Modal Inspector
 * Features real projects from Jatin's Engineering Roadmap v2:
 * Backend & Distributed Systems Core + Deep AI/ML Specialization
 * Clearly tagged: Built progressively alongside deep curriculum
 */
(function() {
  const projectDetails = {
    p1: {
      title: "Custom C++ Memory Profiler & Leak Detector",
      category: "C++ & Systems",
      badge: "Built alongside C++ Core & Memory Model",
      status: "Foundations Milestone",
      summary: "A low-level C++ memory profiler that globally overrides operator new and delete to inspect allocation patterns, tracks heap/stack memory layout, and catches memory leaks at runtime using RAII.",
      architecture: [
        "Overrides global new/delete with tracking wrappers logging size, address, and source line pointers.",
        "Custom hash map with zero-overhead allocation to record live memory allocations without infinite recursion.",
        "Generates detailed runtime leak report on exit with byte sizes and allocation traces."
      ],
      tags: ["C++20", "Memory Model", "RAII", "Pointers", "Leak Detection"],
      github: "https://github.com/jatinjangra123beep/cpp-memory-profiler",
      demo: "Terminal Execution"
    },

    p2: {
      title: "CLI Hierarchical File Browser & Search Engine",
      category: "C++ & Systems",
      badge: "Built alongside Trees, Heaps & CLI Architecture",
      status: "Systems Milestone",
      summary: "A high-efficiency command-line file exploration tool implemented in modern C++ with tree serialization, custom Trie/regex file searching, and rapid directory indexing.",
      architecture: [
        "N-ary tree structure for representing hierarchical filesystem in memory with serialized caching.",
        "Custom Trie and regex matching engine for sub-millisecond path and filename lookups.",
        "Interactive CLI with colored syntax, pagination, and file metadata display."
      ],
      tags: ["C++", "N-ary Trees", "Trie", "Regex", "CLI Architecture", "POSIX"],
      github: "https://github.com/jatinjangra123beep/cli-hierarchical-browser",
      demo: "CLI Shell"
    },

    p3: {
      title: "Multi-Threaded Banking System Simulator",
      category: "C++ & Systems",
      badge: "Built alongside OS Concurrency & LLD",
      status: "Systems Depth Milestone",
      summary: "High-concurrency banking transaction engine in modern C++ designed to withstand high-volume simultaneous transfers without deadlocks, race conditions, or state corruption.",
      architecture: [
        "Hierarchical mutex locking protocol to mathematically eliminate circular wait deadlocks.",
        "Worker thread pool with synchronized task queue for decoupled transaction handling.",
        "ACID-compliant in-memory ledger with thread-safe audit trail and balance verification."
      ],
      tags: ["C++", "Multithreading", "Mutex Locks", "Deadlock Prevention", "Concurrency", "LLD"],
      github: "https://github.com/jatinjangra123beep/multithreaded-banking-simulator",
      demo: "Concurrency Benchmark"
    },

    p4: {
      title: "Distributed Log Ingestion Engine",
      category: "Backend & Distributed",
      badge: "Built alongside Networking & Node.js/PostgreSQL",
      status: "Backend Core Milestone",
      summary: "High-throughput log ingestion server architected with Node.js, TypeScript, and PostgreSQL. Handles asynchronous log streams, batch writes, and optimized relational indexing.",
      architecture: [
        "Event loop non-blocking ingestion pipeline receiving log events via authenticated REST endpoints.",
        "In-memory stream buffering with periodic bulk INSERTs to maximize PostgreSQL write throughput.",
        "EXPLAIN ANALYZE-tuned composite B-Tree indexes for fast timestamp and severity queries."
      ],
      tags: ["Node.js", "TypeScript", "PostgreSQL", "REST APIs", "SQL Optimization"],
      github: "https://github.com/jatinjangra123beep/distributed-log-ingestion",
      demo: "REST API Endpoint"
    },

    p5: {
      title: "Multi-Tenant E-Commerce Core API",
      category: "Backend & Distributed",
      badge: "Built alongside Auth, Redis & Docker",
      status: "Backend Core Milestone",
      summary: "Production-grade, containerized e-commerce backend with role-based access control, JWT refresh token rotation, Redis caching with cache stampede mitigation, and sliding sessions.",
      architecture: [
        "JWT + sliding refresh token rotation with Redis blacklist for instant session invalidation.",
        "Redis caching layer with distributed locks (Redlock) to prevent cache stampede under heavy load.",
        "Multi-stage Dockerfile optimized to under 50MB with docker-compose multi-service orchestration."
      ],
      tags: ["Node.js", "TypeScript", "Redis", "Docker", "JWT / Auth", "PostgreSQL"],
      github: "https://github.com/jatinjangra123beep/multitenant-ecommerce-core",
      demo: "Live Container API"
    },

    p6: {
      title: "Real-Time Streaming Analytics Platform",
      category: "Backend & Distributed",
      badge: "Built alongside System Design & Kafka",
      status: "Distributed Systems Milestone",
      summary: "Event-driven real-time analytics pipeline designed to process streaming events using Apache Kafka, consumer worker pools, Redis aggregations, and PostgreSQL persistence.",
      architecture: [
        "Kafka topic partitioning ensuring ordered event processing across horizontal worker pools.",
        "Redis sorted sets and hyperloglog for sub-second real-time metrics and rolling windows.",
        "Fault-tolerant worker consumers with dead-letter queue (DLQ) for poisoned messages."
      ],
      tags: ["Kafka", "Distributed Systems", "Redis", "Event-Driven", "PostgreSQL", "Scalability"],
      github: "https://github.com/jatinjangra123beep/realtime-streaming-analytics",
      demo: "Pipeline Telemetry"
    },

    p7: {
      title: "Intelligent Document Search Engine (RAG)",
      category: "AI/ML Specialization",
      badge: "Built alongside Dedicated AI/ML Block",
      status: "AI/ML Specialization Milestone",
      summary: "End-to-end production RAG platform: document upload → text chunking → vector embeddings → pgvector search → authenticated conversational API with context management.",
      architecture: [
        "Chunking and embedding pipeline converting PDFs into dense semantic vector representations.",
        "PostgreSQL pgvector similarity search with IVFFlat / HNSW indexes for low-latency retrieval.",
        "Authenticated conversational backend with prompt orchestration, guardrails, and context caching."
      ],
      tags: ["Python", "RAG", "Embeddings", "pgvector", "LLM Engineering", "Vector DB"],
      github: "https://github.com/jatinjangra123beep/rag-document-search-engine",
      demo: "Conversational RAG API"
    }
  };

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (cat === 'all' || card.getAttribute('data-category') === cat) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });

      if (window.cyberAudio) window.cyberAudio.playClick();
    });
  });

  // Project Modal
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('project-modal-title');
  const modalBody = document.getElementById('project-modal-body');
  const closeBtn = document.getElementById('close-project-btn');

  function openProjectModal(projectId) {
    const proj = projectDetails[projectId];
    if (!proj || !modal || !modalBody) return;

    modalTitle.textContent = proj.title;

    let html = `
      <div style="display:grid; gap:18px;">
        <div style="background:#f8fafc; border:2px solid var(--ink); border-radius:8px; padding:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <span style="background:var(--lime); border:1px solid var(--ink); padding:3px 10px; border-radius:4px; font-weight:700; font-size:0.85rem; font-family:var(--font-mono);">${proj.badge}</span>
            <span style="background:var(--ink); color:#fff; padding:2px 8px; border-radius:4px; font-size:0.75rem; font-family:var(--font-mono);">${proj.status}</span>
          </div>
          <p style="margin-top:10px; font-size:1.05rem; line-height:1.6; color:#1e293b;">${proj.summary}</p>
          <div style="margin-top:8px; font-size:0.85rem; color:#64748b; font-family:var(--font-mono);">
            ⚡ <em>Note: Built progressively alongside deep systems, backend &amp; AI engineering curriculum.</em>
          </div>
        </div>

        <div style="background:#fff; border:2px solid var(--ink); border-radius:8px; padding:16px; box-shadow:3px 3px 0 var(--ink);">
          <h4 style="font-size:1.15rem; margin-bottom:10px; color:#0f172a;">System Architecture &amp; Key Technical Highlights:</h4>
          <ul style="list-style:square; padding-left:22px; color:#334155; display:grid; gap:6px;">
            ${proj.architecture.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          ${proj.tags.map(t => `<span style="background:var(--paper); border:2px solid var(--ink); padding:3px 10px; border-radius:6px; font-weight:700; font-size:0.85rem; font-family:var(--font-mono); box-shadow:2px 2px 0 var(--ink);">${t}</span>`).join('')}
        </div>

        <div style="display:flex; gap:12px; margin-top:10px; flex-wrap:wrap;">
          <a href="${proj.github}" target="_blank" rel="noopener" class="btn btn-primary">View GitHub Repo</a>
          <button type="button" class="btn btn-cyan" onclick="if(window.toast) window.toast('Project specifications &amp; architecture initialized!', '🚀')">Inspect Specifications</button>
        </div>
      </div>
    `;

    modalBody.innerHTML = html;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (window.cyberAudio) window.cyberAudio.playLaser();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (window.cyberAudio) window.cyberAudio.playClick();
  }

  document.querySelectorAll('.open-project-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pId = btn.getAttribute('data-project');
      if (pId) openProjectModal(pId);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  window.projectApp = { open: openProjectModal, close: closeProjectModal };
})();
