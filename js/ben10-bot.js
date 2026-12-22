/**
 * Omnitrix 3D Ben 10 Assistant (v2.0)
 * - Sculpted Three.js Alien Force Ben 10 with procedural "10" & Omnitrix textures
 * - Web Speech API (TTS) voice synthesis synced with 3D lip/gesture animation
 * - System Design & Portfolio Knowledge Engine
 */
(function () {
  const launcher = document.getElementById('ben10-launcher');
  const panel = document.getElementById('ben10-panel');
  const closeBtn = document.getElementById('ben10-close');
  const alienModeBtn = document.getElementById('ben10-alien-mode');
  const voiceBtn = document.getElementById('ben10-voice-toggle');
  const stageEl = document.getElementById('ben10-stage');
  const messagesEl = document.getElementById('ben10-messages');
  const chipsEl = document.getElementById('ben10-chips');
  const formEl = document.getElementById('ben10-form');
  const inputEl = document.getElementById('ben10-input');

  if (!launcher || !panel || !stageEl || !messagesEl) return;

  // ---------------------------------------------------------------------------
  // 1. Speech Engine (Web Speech API TTS)
  // ---------------------------------------------------------------------------
  const SpeechEngine = {
    enabled: localStorage.getItem('ben10_voice') !== 'off',
    speaking: false,
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,

    toggle() {
      this.enabled = !this.enabled;
      localStorage.setItem('ben10_voice', this.enabled ? 'on' : 'off');
      if (!this.enabled) this.stop();
      return this.enabled;
    },

    stop() {
      this.speaking = false;
      if (this.supported) {
        try {
          window.speechSynthesis.cancel();
        } catch (e) {
          // Ignore browser cancellation errors
        }
      }
    },

    speak(text, onStateChange) {
      if (!this.enabled || !this.supported) {
        this.speaking = false;
        if (onStateChange) onStateChange(false);
        return;
      }

      this.stop();
      const cleanText = text.replace(/\((\d+)\)/g, '$1').replace(/\/\/+/g, ' ');
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.rate = 1.05;
      utter.pitch = 1.06;
      utter.volume = 0.95;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /en/i.test(v.lang) && /david|mark|alex|daniel|google us english/i.test(v.name)) ||
        voices.find((v) => /en/i.test(v.lang));
      if (preferred) utter.voice = preferred;

      utter.onstart = () => {
        this.speaking = true;
        if (onStateChange) onStateChange(true);
      };
      utter.onend = () => {
        this.speaking = false;
        if (onStateChange) onStateChange(false);
      };
      utter.onerror = () => {
        this.speaking = false;
        if (onStateChange) onStateChange(false);
      };

      try {
        window.speechSynthesis.speak(utter);
      } catch (e) {
        this.speaking = false;
      }
    }
  };

  function syncVoiceButton() {
    if (!voiceBtn) return;
    if (!SpeechEngine.supported) {
      voiceBtn.textContent = '🔇 NO TTS';
      voiceBtn.classList.add('muted');
      voiceBtn.disabled = true;
      return;
    }
    voiceBtn.textContent = SpeechEngine.enabled ? '🔊 VOICE' : '🔇 MUTED';
    voiceBtn.classList.toggle('muted', !SpeechEngine.enabled);
  }
  syncVoiceButton();

  if (voiceBtn) {
    voiceBtn.addEventListener('click', () => {
      const active = SpeechEngine.toggle();
      syncVoiceButton();
      if (window.cyberAudio) window.cyberAudio.playBlip(active ? 780 : 360, 0.05);
    });
  }

  // ---------------------------------------------------------------------------
  // 1B. Omnitrix Alien Theme Switcher
  // ---------------------------------------------------------------------------
  const ALIEN_MODES = [
    { name: 'BEN 10', hex: '#b4f728', three: 0xb4f728 },
    { name: 'UPGRADE', hex: '#00f0ff', three: 0x00f0ff },
    { name: 'HEATBLAST', hex: '#ffbe1a', three: 0xffbe1a },
    { name: 'GHOSTFREAK', hex: '#a855f7', three: 0xa855f7 }
  ];
  let alienIdx = 0;
  let activeOmnitrixLight = null;
  let activeOmnitrixCore = null;
  let activeOuterRing = null;

  if (alienModeBtn) {
    alienModeBtn.addEventListener('click', () => {
      alienIdx = (alienIdx + 1) % ALIEN_MODES.length;
      const mode = ALIEN_MODES[alienIdx];
      document.documentElement.style.setProperty('--lime', mode.hex);
      alienModeBtn.textContent = `⚡ ${mode.name}`;
      flashTimer = 0.9;

      if (activeOmnitrixLight) activeOmnitrixLight.color.setHex(mode.three);
      if (activeOmnitrixCore) {
        activeOmnitrixCore.material.color.setHex(mode.three);
        activeOmnitrixCore.material.emissive.setHex(mode.three);
      }
      if (activeOuterRing) activeOuterRing.material.color.setHex(mode.three);

      if (window.cyberAudio) window.cyberAudio.playSuccess();
      if (window.toast) window.toast(`Omnitrix transformed: ${mode.name} Mode!`, '⚡');
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Templated Questions & System Design Knowledge Engine
  // ---------------------------------------------------------------------------
  const QUICK_QUESTIONS = [
    { label: 'Who is Jatin?', query: 'who is jatin' },
    { label: 'Nexora Startup', query: 'tell me about nexora startup' },
    { label: 'System Design', query: 'explain system design work' },
    { label: 'Top Projects', query: 'show top projects' },
    { label: 'AI/ML & RAG', query: 'tell me about ai ml rag' },
    { label: 'Tech Stack', query: 'what is his tech stack' },
    { label: 'Open Resume', query: 'open resume' },
    { label: 'Contact / Hire', query: 'how to contact jatin' }
  ];

  const INTENTS = [
    {
      keywords: ['nexora', 'startup', 'founder', 'vision', 'company', 'insta', 'instagram', 'engineeringx'],
      reply:
        "Nexora is Jatin's engineering startup vision — focused on systems-first software, distributed reliability, and applied A I engineering rather than surface-level demos. Follow the build journey at @nexora_engineeringx on Instagram!",
      actions: [
        { label: 'Nexora Instagram', type: 'link', url: 'https://www.instagram.com/nexora_engineeringx/' },
        { label: 'Engineering Journey', type: 'scroll', target: '#journey' }
      ]
    },
    {
      keywords: ['system', 'design', 'architecture', 'distributed', 'kafka', 'scale', 'redis', 'sharding'],
      reply:
        'For System Design, Jatin builds real distributed pipelines: an event-driven Kafka Analytics Platform flowing from producers to workers, Redis cache, and PostgreSQL, plus a Multi-Tenant E-Commerce Core API with JWT rotation, rate-limiting, and Docker.',
      actions: [
        { label: 'Inspect Projects', type: 'scroll', target: '#projects' },
        { label: 'Open Whiteboard', type: 'scroll', target: '#whiteboard-section' }
      ]
    },
    {
      keywords: ['who', 'jatin', 'about', 'intro', 'college', 'bmu', 'education', 'degree'],
      reply:
        "It's Hero Time! Jatin is a second-year Computer Science A I M L student at BMU Rohtak. He focuses on Backend and Distributed Systems with a deep A I and M L specialization, proving skill through real self-built code.",
      actions: [{ label: 'Jump to Journey', type: 'scroll', target: '#journey' }]
    },
    {
      keywords: ['project', 'build', 'work', 'portfolio', 'banking', 'profiler', 'log'],
      reply:
        'Jatin has 7 core engineering builds: a C plus plus Memory Profiler, CLI File Browser, Multi-Threaded Banking Simulator, Distributed Log Ingestion Engine, Multi-Tenant E-Commerce API, Real-Time Kafka Analytics, and an Intelligent RAG Search Engine.',
      actions: [{ label: 'Inspect Projects', type: 'scroll', target: '#projects' }]
    },
    {
      keywords: ['ai', 'ml', 'aiml', 'llm', 'vector', 'pgvector', 'embedding', 'rag', 'search'],
      reply:
        'In A I and M L, Jatin built a Production Intelligent Document Search Engine using RAG. It handles PDF chunking, dense embeddings, pgvector similarity search, and an authenticated conversational API.',
      actions: [{ label: 'View AI/ML Projects', type: 'scroll', target: '#projects' }]
    },
    {
      keywords: ['skill', 'stack', 'tech', 'language', 'learn', 'c++', 'node', 'postgres', 'docker'],
      reply:
        'Jatin works with C plus plus 20, OS and DBMS internals, Node.js with TypeScript, PostgreSQL, Redis, Docker, Kafka, and Python with pgvector — backed by weekly Codeforces competitive programming.',
      actions: [
        { label: 'Skills & Learning', type: 'scroll', target: '#skills' },
        { label: 'DSA Notes', type: 'scroll', target: '#notes' }
      ]
    },
    {
      keywords: ['resume', 'cv', 'pdf', 'hire', 'intern', 'internship'],
      reply:
        'Jatin is open to paid SDE Internships in Backend, Systems, and A I Engineering. Let me pull up his ATS-ready Resume for you.',
      actions: [{ label: 'Open Resume Modal', type: 'resume' }]
    },
    {
      keywords: ['contact', 'email', 'mail', 'reach', 'github', 'linkedin', 'leetcode', 'talk', 'gmail'],
      reply:
        'You can email Jatin at jatinjangra272@gmail.com, check his GitHub and LinkedIn at jatinjangra123beep, or follow his startup Nexora at @nexora_engineeringx on Instagram.',
      actions: [
        { label: 'Copy Gmail', type: 'copy-email' },
        { label: 'GitHub', type: 'link', url: 'https://github.com/jatinjangra123beep' },
        { label: 'LinkedIn', type: 'link', url: 'https://linkedin.com/in/jatinjangra123beep' },
        { label: 'Contact Section', type: 'scroll', target: '#contact' }
      ]
    },
    {
      keywords: ['whiteboard', 'draw', 'board', 'diagram', 'canvas'],
      reply:
        'Want to sketch system design diagrams or binary trees? Jatin built an interactive Algo Whiteboard with smooth ink, BST templates, and PNG export.',
      actions: [{ label: 'Open Whiteboard', type: 'scroll', target: '#whiteboard-section' }]
    },
    {
      keywords: ['ben', 'omnitrix', 'hero', 'alien', 'hello', 'hi', 'hey', 'hola'],
      reply:
        "Omnitrix online! I'm Ben 10, Jatin's 3D assistant. Drag me around to inspect the Omnitrix, or tap any quick question below and I'll walk you through his systems!"
    }
  ];

  const FALLBACK_REPLY = {
    reply:
      "My Omnitrix scanner didn't lock onto a specific topic there. Ask me about Jatin's system design, projects, tech stack, A I RAG engine, or resume!",
    actions: [{ label: 'View Projects', type: 'scroll', target: '#projects' }]
  };

  function matchIntent(rawText) {
    const text = rawText.toLowerCase().trim();
    let best = null;
    let bestScore = 0;

    for (const intent of INTENTS) {
      let score = 0;
      for (const kw of intent.keywords) {
        if (text.includes(kw)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = intent;
      }
    }
    return bestScore > 0 ? best : FALLBACK_REPLY;
  }

  // ---------------------------------------------------------------------------
  // 3. Procedural Textures + Sculpted 3D Ben 10 (Alien Force Edition)
  // ---------------------------------------------------------------------------
  let sceneReady = false;
  let talkTimer = 0;
  let flashTimer = 0;

  function makeBadgeTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0c0f17';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 116, 116);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 68px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('10', 64, 68);
    return new THREE.CanvasTexture(c);
  }

  function makeOmnitrixTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0b140d';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#b4f728';
    ctx.beginPath();
    ctx.moveTo(20, 16);
    ctx.lineTo(108, 16);
    ctx.lineTo(74, 64);
    ctx.lineTo(108, 112);
    ctx.lineTo(20, 112);
    ctx.lineTo(54, 64);
    ctx.closePath();
    ctx.fill();
    return new THREE.CanvasTexture(c);
  }

  function init3DScene() {
    if (sceneReady) return;
    if (typeof THREE === 'undefined') {
      stageEl.innerHTML =
        '<div class="ben10-fallback"><div class="omnitrix-dial"></div><span>OMNITRIX HOLOGRAM ONLINE</span></div>';
      sceneReady = true;
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (err) {
      stageEl.innerHTML =
        '<div class="ben10-fallback"><div class="omnitrix-dial"></div><span>OMNITRIX HOLOGRAM ONLINE</span></div>';
      sceneReady = true;
      return;
    }

    sceneReady = true;
    const width = stageEl.clientWidth || 384;
    const height = stageEl.clientHeight || 205;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    stageEl.insertBefore(renderer.domElement, stageEl.firstChild);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 1.38, 3.75);
    camera.lookAt(0, 1.12, 0);

    // Three-point studio + Omnitrix lighting
    scene.add(new THREE.HemisphereLight(0xe6fff0, 0x0d1b14, 1.15));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(2.4, 4.2, 3.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00f0ff, 0.65);
    rimLight.position.set(-2.6, 2.6, -2.5);
    scene.add(rimLight);

    const omnitrixLight = new THREE.PointLight(0xb4f728, 1.2, 3.2);
    scene.add(omnitrixLight);

    const character = buildBen10Character(omnitrixLight);
    scene.add(character.root);
    activeOmnitrixLight = omnitrixLight;
    activeOmnitrixCore = character.omnitrixCore;

    // Holographic Pedestal Rings
    const outerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.58, 0.66, 48),
      new THREE.MeshBasicMaterial({ color: ALIEN_MODES[alienIdx].three, side: THREE.DoubleSide, transparent: true, opacity: 0.72 })
    );
    activeOuterRing = outerRing;
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.y = 0.02;
    scene.add(outerRing);

    const innerDisk = new THREE.Mesh(
      new THREE.CircleGeometry(0.56, 36),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.14 })
    );
    innerDisk.rotation.x = -Math.PI / 2;
    innerDisk.position.y = 0.015;
    scene.add(innerDisk);

    // Smooth orbit drag + cursor tracking
    let dragYaw = 0;
    let dragVel = 0;
    let isDragging = false;
    let lastX = 0;
    let pointerX = 0;
    let pointerY = 0;

    stageEl.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastX = e.clientX;
      dragVel = 0;
      flashTimer = 0.55;
      if (window.cyberAudio) window.cyberAudio.playBlip(760, 0.05);
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });

    window.addEventListener('pointermove', (e) => {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      }
      if (isDragging) {
        const dx = e.clientX - lastX;
        dragVel = dx * 0.014;
        dragYaw += dragVel;
        lastX = e.clientX;
      }
    });

    window.addEventListener('resize', () => {
      if (!panel.classList.contains('open')) return;
      const w = stageEl.clientWidth || 384;
      const h = stageEl.clientHeight || 205;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      if (!panel.classList.contains('open')) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // Inertial spin decay
      if (!isDragging) {
        dragYaw += dragVel;
        dragVel *= 0.92;
      }

      // Smooth breathing & stance
      character.root.position.y = Math.sin(t * 2.1) * 0.018;
      const targetYaw = THREE.MathUtils.clamp(pointerX * 0.32, -0.42, 0.42);
      character.root.rotation.y += (dragYaw + targetYaw * 0.35 - character.root.rotation.y) * 0.1;

      const isActivelyTalking = SpeechEngine.speaking || talkTimer > 0;
      if (talkTimer > 0) talkTimer = Math.max(0, talkTimer - dt);

      // Head tracking + talking nod
      const nod = isActivelyTalking ? Math.sin(t * 12) * 0.06 : 0;
      character.headGroup.rotation.y += (targetYaw * 0.65 - character.headGroup.rotation.y) * 0.12;
      character.headGroup.rotation.x +=
        (THREE.MathUtils.clamp(pointerY * 0.18, -0.18, 0.18) + nod - character.headGroup.rotation.x) * 0.14;

      // Mouth lip-sync & Omnitrix arm gesture
      if (isActivelyTalking) {
        const lip = 0.7 + Math.abs(Math.sin(t * 18) * Math.cos(t * 11)) * 2.1;
        character.mouth.scale.y += (lip - character.mouth.scale.y) * 0.45;
        character.omnitrixArm.rotation.x += (-0.52 + Math.sin(t * 8) * 0.15 - character.omnitrixArm.rotation.x) * 0.15;
        character.omnitrixArm.rotation.z += (-0.22 - character.omnitrixArm.rotation.z) * 0.15;
      } else {
        character.mouth.scale.y += (0.42 - character.mouth.scale.y) * 0.25;
        character.omnitrixArm.rotation.x += (Math.sin(t * 1.9) * 0.04 - character.omnitrixArm.rotation.x) * 0.1;
        character.omnitrixArm.rotation.z += (-0.14 - character.omnitrixArm.rotation.z) * 0.1;
      }
      character.rightArm.rotation.x = -Math.sin(t * 1.9) * 0.04;

      // Omnitrix glow
      if (flashTimer > 0) flashTimer = Math.max(0, flashTimer - dt);
      const pulse = 1.0 + Math.sin(t * 4) * 0.35 + (isActivelyTalking ? 1.0 : 0) + flashTimer * 2.4;
      omnitrixLight.intensity = pulse;
      character.omnitrixCore.material.emissiveIntensity = 0.8 + pulse * 0.5;
      outerRing.material.opacity = 0.45 + Math.sin(t * 3) * 0.22;

      renderer.render(scene, camera);
    }
    animate();
  }

  function buildBen10Character(omnitrixLight) {
    const root = new THREE.Group();
    const badgeTex = makeBadgeTexture();
    const omniTex = makeOmnitrixTexture();

    const mat = {
      skin: new THREE.MeshStandardMaterial({ color: 0xf1c29b, roughness: 0.62 }),
      hair: new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.72 }),
      jacket: new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.48 }),
      shirt: new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.75 }),
      white: new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.38 }),
      jeans: new THREE.MeshStandardMaterial({ color: 0x1d3b8b, roughness: 0.74 }),
      shoeDark: new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.58 }),
      eyeGreen: new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x0b3d1c }),
      black: new THREE.MeshStandardMaterial({ color: 0x090d14, roughness: 0.45 }),
      silver: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7, roughness: 0.28 }),
      badge: new THREE.MeshStandardMaterial({ map: badgeTex, roughness: 0.4 }),
      omnitrix: new THREE.MeshStandardMaterial({
        map: omniTex,
        color: 0xb4f728,
        emissive: 0x9ef01a,
        emissiveIntensity: 1.2
      })
    };

    // Legs (slightly wider heroic stance matching reference image)
    [-0.135, 0.135].forEach((x, idx) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(x, 0.86, 0);
      legGroup.rotation.z = idx === 0 ? -0.06 : 0.06;
      root.add(legGroup);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.082, 0.42, 14), mat.jeans);
      thigh.position.y = -0.21;
      legGroup.add(thigh);

      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.076, 0.4, 14), mat.jeans);
      calf.position.y = -0.6;
      legGroup.add(calf);

      // Sneaker (black upper + white sole + white toe cap)
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.035, 0.28), mat.white);
      sole.position.set(0, -0.825, 0.045);
      legGroup.add(sole);

      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.075, 0.26), mat.shoeDark);
      shoe.position.set(0, -0.78, 0.04);
      legGroup.add(shoe);

      const toe = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.06, 0.09), mat.white);
      toe.position.set(0, -0.785, 0.14);
      legGroup.add(toe);
    });

    // Sculpted Torso (open green jacket + dark grey undershirt + white stripe + "10" chest badge)
    const undershirt = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.155, 0.62, 18), mat.shirt);
    undershirt.scale.set(1.18, 1, 0.72);
    undershirt.position.set(0, 1.16, 0);
    root.add(undershirt);

    // Left & right green jacket panels
    [-0.135, 0.135].forEach((jx) => {
      const panelMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.61, 0.265), mat.jacket);
      panelMesh.position.set(jx, 1.16, 0.008);
      root.add(panelMesh);
    });

    // Jacket back
    const jacketBack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.61, 0.14), mat.jacket);
    jacketBack.position.set(0, 1.16, -0.065);
    root.add(jacketBack);

    // White vertical stripe down jacket's left side
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.614, 0.272), mat.white);
    stripe.position.set(0.13, 1.16, 0.01);
    root.add(stripe);

    // "10" Badge on jacket chest
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.085, 0.02), mat.badge);
    badge.position.set(0.13, 1.31, 0.148);
    root.add(badge);

    // Popped Jacket Collar
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.17, 0.09, 18, 1, true, Math.PI * 0.15, Math.PI * 1.7),
      mat.jacket
    );
    collar.position.set(0, 1.49, -0.01);
    collar.rotation.y = Math.PI;
    root.add(collar);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.12, 12), mat.skin);
    neck.position.set(0, 1.52, 0);
    root.add(neck);

    // Head Group (sculpted anime/cartoon proportions)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.7, 0);
    root.add(headGroup);

    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.195, 24, 24), mat.skin);
    cranium.scale.set(0.95, 1.06, 0.96);
    headGroup.add(cranium);

    const chin = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), mat.skin);
    chin.position.set(0, -0.1, 0.05);
    chin.scale.set(0.95, 0.85, 0.9);
    headGroup.add(chin);

    // Ears
    [-0.185, 0.185].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), mat.skin);
      ear.position.set(ex, -0.01, -0.01);
      ear.scale.set(0.55, 1.0, 0.7);
      headGroup.add(ear);
    });

    // Layered Brown Hair (cap + swept forehead locks + sideburns)
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.212, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.6),
      mat.hair
    );
    hairCap.position.set(0, 0.035, -0.015);
    hairCap.rotation.x = -0.22;
    headGroup.add(hairCap);

    const hairLocks = [
      { x: -0.09, y: 0.145, z: 0.145, rx: 0.95, rz: 0.35, r: 0.065, h: 0.17 },
      { x: -0.01, y: 0.165, z: 0.165, rx: 1.05, rz: 0.12, r: 0.072, h: 0.19 },
      { x: 0.085, y: 0.14, z: 0.15, rx: 0.98, rz: -0.28, r: 0.065, h: 0.17 },
      { x: -0.155, y: 0.04, z: 0.08, rx: 0.5, rz: 0.65, r: 0.055, h: 0.16 },
      { x: 0.155, y: 0.04, z: 0.08, rx: 0.5, rz: -0.65, r: 0.055, h: 0.16 }
    ];
    hairLocks.forEach((b) => {
      const lock = new THREE.Mesh(new THREE.ConeGeometry(b.r, b.h, 10), mat.hair);
      lock.position.set(b.x, b.y, b.z);
      lock.rotation.set(b.rx, 0, b.rz);
      headGroup.add(lock);
    });

    // Nose
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.05, 8), mat.skin);
    nose.position.set(0, -0.02, 0.195);
    nose.rotation.x = 1.2;
    headGroup.add(nose);

    // Expressive Green Eyes (Sclera + Green Iris + Pupil)
    [-0.068, 0.068].forEach((ex, idx) => {
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), mat.white);
      sclera.position.set(ex, 0.015, 0.168);
      sclera.scale.set(1.12, 0.85, 0.55);
      headGroup.add(sclera);

      const iris = new THREE.Mesh(new THREE.SphereGeometry(0.021, 12, 12), mat.eyeGreen);
      iris.position.set(ex, 0.015, 0.184);
      headGroup.add(iris);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 10), mat.black);
      pupil.position.set(ex, 0.015, 0.196);
      headGroup.add(pupil);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.016, 0.02), mat.hair);
      brow.position.set(ex, 0.062, 0.178);
      brow.rotation.z = idx === 0 ? -0.14 : 0.14;
      headGroup.add(brow);
    });

    // Animated Mouth
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.02, 0.02), mat.black);
    mouth.position.set(0, -0.088, 0.178);
    headGroup.add(mouth);

    // Arms (Right arm with double white stripes; Left arm with Omnitrix)
    function createArm(side, hasRightStripes) {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.285, 1.41, 0);

      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.26, 12), mat.jacket);
      upper.position.y = -0.13;
      armGroup.add(upper);

      if (hasRightStripes) {
        [-0.12, -0.165].forEach((sy) => {
          const s = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.064, 0.022, 12), mat.white);
          s.position.y = sy;
          armGroup.add(s);
        });
      }

      const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.24, 12), mat.jacket);
      forearm.position.y = -0.36;
      armGroup.add(forearm);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.032, 12), mat.white);
      cuff.position.y = -0.46;
      armGroup.add(cuff);

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.054, 12, 12), mat.skin);
      hand.position.y = -0.53;
      hand.scale.set(0.95, 1.15, 0.85);
      armGroup.add(hand);

      return armGroup;
    }

    const rightArm = createArm(-1, true);
    const omnitrixArm = createArm(1, false);
    rightArm.rotation.z = 0.14;
    omnitrixArm.rotation.z = -0.14;

    // Detailed Omnitrix on Ben's left wrist
    const omnitrixBand = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.085, 16), mat.black);
    omnitrixBand.position.y = -0.43;
    omnitrixArm.add(omnitrixBand);

    const omnitrixBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.028, 16), mat.silver);
    omnitrixBezel.rotation.z = Math.PI / 2;
    omnitrixBezel.position.set(0.056, -0.43, 0.008);
    omnitrixArm.add(omnitrixBezel);

    const omnitrixCore = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.032, 16), mat.omnitrix);
    omnitrixCore.rotation.z = Math.PI / 2;
    omnitrixCore.position.set(0.062, -0.43, 0.008);
    omnitrixArm.add(omnitrixCore);

    omnitrixLight.position.set(0.22, -0.43, 0.14);
    omnitrixArm.add(omnitrixLight);

    root.add(rightArm);
    root.add(omnitrixArm);

    return {
      root,
      headGroup,
      mouth,
      omnitrixArm,
      rightArm,
      omnitrixCore
    };
  }

  // ---------------------------------------------------------------------------
  // 4. Chat UI & Portfolio Action Triggers
  // ---------------------------------------------------------------------------
  function appendMessage(text, sender, actions = []) {
    const msg = document.createElement('div');
    msg.className = `ben10-msg ${sender}`;
    msg.textContent = text;

    if (actions.length > 0) {
      const actionWrap = document.createElement('div');
      actionWrap.className = 'ben10-msg-actions';
      actions.forEach((act) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ben10-action-btn';
        btn.textContent = act.label;
        btn.addEventListener('click', () => executeAction(act));
        actionWrap.appendChild(btn);
      });
      msg.appendChild(actionWrap);
    }

    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function executeAction(act) {
    if (window.cyberAudio) window.cyberAudio.playBlip(680, 0.05);

    if (act.type === 'scroll' && act.target) {
      const el = document.querySelector(act.target);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (act.type === 'resume') {
      const resumeBtn = document.querySelector('.open-resume-btn');
      if (resumeBtn) resumeBtn.click();
    } else if (act.type === 'copy-email') {
      const copyBtn = document.querySelector('.copy-email-trigger');
      if (copyBtn) copyBtn.click();
    } else if (act.type === 'link' && act.url) {
      window.open(act.url, '_blank', 'noopener');
    }
  }

  function handleUserQuery(query) {
    const clean = query.trim();
    if (!clean) return;

    appendMessage(clean, 'user');
    if (window.cyberAudio) window.cyberAudio.playKey();

    const response = matchIntent(clean);
    setTimeout(() => {
      talkTimer = 1.6;
      flashTimer = 0.7;
      appendMessage(response.reply, 'bot', response.actions || []);
      SpeechEngine.speak(response.reply);
      if (window.cyberAudio) window.cyberAudio.playSuccess();
    }, 180);
  }

  if (chipsEl) {
    QUICK_QUESTIONS.forEach((item) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'ben10-chip';
      chip.textContent = item.label;
      chip.addEventListener('click', () => handleUserQuery(item.query));
      chipsEl.appendChild(chip);
    });
  }

  function togglePanel(forceOpen) {
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !panel.classList.contains('open');
    panel.classList.toggle('open', shouldOpen);
    launcher.setAttribute('aria-expanded', String(shouldOpen));

    if (shouldOpen) {
      init3DScene();
      flashTimer = 0.6;
      if (window.cyberAudio) window.cyberAudio.playBlip(880, 0.06);
      setTimeout(() => inputEl && inputEl.focus(), 180);
    } else {
      SpeechEngine.stop();
    }
  }

  launcher.addEventListener('click', () => togglePanel());
  if (closeBtn) closeBtn.addEventListener('click', () => togglePanel(false));

  if (formEl && inputEl) {
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = '';
      handleUserQuery(val);
    });
  }

  appendMessage(
    "Hey! I'm Ben 10, Jatin's Omnitrix Assistant. Ask me about his system design, projects, tech stack, or tap a quick question below!",
    'bot'
  );
})();
