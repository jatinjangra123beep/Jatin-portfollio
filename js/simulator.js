/**
 * Interactive System Design Simulator
 * Simulates Client -> API -> Redis -> Kafka -> PostgreSQL under load & failure.
 */
(function () {
  const root = document.getElementById('system-simulator');
  if (!root) return;

  const btnNormal = document.getElementById('sim-normal');
  const btnSpike = document.getElementById('sim-spike');
  const btnKillRedis = document.getElementById('sim-kill-redis');
  const btnReset = document.getElementById('sim-reset');

  const valRps = document.getElementById('sim-rps');
  const valP99 = document.getElementById('sim-p99');
  const valCache = document.getElementById('sim-cache');
  const valLag = document.getElementById('sim-lag');
  const logEl = document.getElementById('sim-log');

  const nodes = {
    client: document.getElementById('sim-node-client'),
    api: document.getElementById('sim-node-api'),
    redis: document.getElementById('sim-node-redis'),
    kafka: document.getElementById('sim-node-kafka'),
    pg: document.getElementById('sim-node-pg')
  };

  const subs = {
    redis: document.getElementById('sim-sub-redis'),
    kafka: document.getElementById('sim-sub-kafka'),
    pg: document.getElementById('sim-sub-pg')
  };

  const pipes = Array.from(document.querySelectorAll('.sim-pipe'));

  const state = {
    spike: false,
    redisDown: false
  };

  function setNodeState(el, mode) {
    if (!el) return;
    el.classList.remove('healthy', 'busy', 'down');
    el.classList.add(mode);
  }

  function renderTelemetry() {
    const jitter = (n) => Math.round((Math.random() - 0.5) * n);

    let rps = state.spike ? 10200 + jitter(380) : 1150 + jitter(90);
    let p99 = 14 + jitter(3);
    let hitRate = 94 + jitter(2);
    let lag = state.spike ? 420 + jitter(80) : 4 + jitter(3);

    if (state.redisDown && state.spike) {
      p99 = 185 + jitter(25);
      hitRate = 0;
      lag = 2650 + jitter(220);
    } else if (state.redisDown) {
      p99 = 62 + jitter(8);
      hitRate = 0;
      lag = 180 + jitter(35);
    } else if (state.spike) {
      p99 = 38 + jitter(6);
      hitRate = 91 + jitter(2);
    }

    if (valRps) {
      valRps.textContent = `${rps.toLocaleString()} req/s`;
      valRps.className = `sim-metric-val ${state.spike ? 'warn' : ''}`;
    }
    if (valP99) {
      valP99.textContent = `${p99} ms`;
      valP99.className = `sim-metric-val ${p99 > 120 ? 'crit' : p99 > 30 ? 'warn' : ''}`;
    }
    if (valCache) {
      valCache.textContent = `${Math.max(0, hitRate)}%`;
      valCache.className = `sim-metric-val ${state.redisDown ? 'crit' : ''}`;
    }
    if (valLag) {
      valLag.textContent = `${Math.max(0, lag)} msgs`;
      valLag.className = `sim-metric-val ${lag > 1000 ? 'crit' : lag > 100 ? 'warn' : ''}`;
    }

    // Node statuses
    setNodeState(nodes.client, state.spike ? 'busy' : 'healthy');
    setNodeState(nodes.api, state.spike ? 'busy' : 'healthy');
    setNodeState(nodes.redis, state.redisDown ? 'down' : state.spike ? 'busy' : 'healthy');
    setNodeState(nodes.kafka, state.spike || state.redisDown ? 'busy' : 'healthy');
    setNodeState(nodes.pg, state.redisDown && state.spike ? 'busy' : 'healthy');

    if (subs.redis) {
      subs.redis.textContent = state.redisDown ? 'OFFLINE (FALLBACK)' : state.spike ? '91% HIT • HOT' : '94% CACHE HIT';
    }
    if (subs.kafka) {
      subs.kafka.textContent = state.spike ? 'BUFFERING BURST' : 'ASYNC STREAM';
    }
    if (subs.pg) {
      subs.pg.textContent = state.redisDown ? 'DIRECT READ/WRITE' : 'INDEXED WRITES';
    }

    pipes.forEach((pipe, idx) => {
      pipe.classList.remove('fast', 'dead');
      if (state.redisDown && idx === 1) {
        pipe.classList.add('dead');
      } else if (state.spike) {
        pipe.classList.add('fast');
      }
    });
  }

  function updateLog() {
    if (!logEl) return;
    if (state.redisDown && state.spike) {
      logEl.innerHTML =
        '<strong>[CRITICAL FALLBACK]</strong> Redis killed during 10k req/s spike! API bypasses cache → reads hit PostgreSQL directly while Kafka buffers write bursts to prevent DB connection exhaustion.';
    } else if (state.redisDown) {
      logEl.innerHTML =
        '<strong>[CACHE FAILOVER]</strong> Redis is OFFLINE (0% hit rate). Circuit breaker routes reads to PostgreSQL B-Tree indexes; P99 rises from ~14ms to ~62ms without crashing.';
    } else if (state.spike) {
      logEl.innerHTML =
        '<strong>[TRAFFIC SPIKE: 10K REQ/S]</strong> Redis absorbs ~91% of read load; Kafka queues async write events so PostgreSQL stays steady at controlled batch throughput.';
    } else {
      logEl.innerHTML =
        '<strong>[STEADY STATE]</strong> Healthy pipeline: Redis serves ~94% cache hits at ~14ms P99, while Kafka streams async events into PostgreSQL.';
    }
  }

  function syncButtons() {
    if (btnNormal) btnNormal.classList.toggle('active', !state.spike && !state.redisDown);
    if (btnSpike) btnSpike.classList.toggle('active', state.spike);
    if (btnKillRedis) {
      btnKillRedis.classList.toggle('active', state.redisDown);
      btnKillRedis.textContent = state.redisDown ? '🔄 Restore Redis' : '💥 Kill Redis';
    }
  }

  if (btnNormal) {
    btnNormal.addEventListener('click', () => {
      state.spike = false;
      state.redisDown = false;
      syncButtons();
      updateLog();
      renderTelemetry();
      if (window.cyberAudio) window.cyberAudio.playSuccess();
    });
  }

  if (btnSpike) {
    btnSpike.addEventListener('click', () => {
      state.spike = !state.spike;
      syncButtons();
      updateLog();
      renderTelemetry();
      if (window.cyberAudio) window.cyberAudio.playBlip(840, 0.06);
      if (window.toast) window.toast(state.spike ? 'Simulating 10k req/s burst!' : 'Traffic returned to 1k req/s', '🔥');
    });
  }

  if (btnKillRedis) {
    btnKillRedis.addEventListener('click', () => {
      state.redisDown = !state.redisDown;
      syncButtons();
      updateLog();
      renderTelemetry();
      if (window.cyberAudio) window.cyberAudio.playBlip(state.redisDown ? 260 : 720, 0.08);
      if (window.toast) window.toast(state.redisDown ? 'Redis killed — watching fallback!' : 'Redis restored!', state.redisDown ? '💥' : '✅');
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      state.spike = false;
      state.redisDown = false;
      syncButtons();
      updateLog();
      renderTelemetry();
      if (window.cyberAudio) window.cyberAudio.playSuccess();
    });
  }

  syncButtons();
  updateLog();
  renderTelemetry();
  setInterval(renderTelemetry, 900);
})();
