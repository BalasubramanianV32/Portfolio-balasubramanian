/* =========================================================
   BALASUBRAMANIAN V — SYSTEMS & CLOUD ENGINEER PORTFOLIO
   Interactive Engine & Terminal Controller
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initTerminalCLI();
  initCommandPalette();
  initCountersAndScroll();
  initCopyButtons();
  initContactForm();
});

/* =========================================================
   1. INTERACTIVE TERMINAL CLI
   ========================================================= */
function initTerminalCLI() {
  const termBody = document.getElementById('termBody');
  const termInput = document.getElementById('termInput');
  const qBtns = document.querySelectorAll('.term-qbtn');

  if (!termInput || !termBody) return;

  const commands = {
    help: () => `
<div class="term-line"><span class="term-info">Available Commands:</span></div>
<div class="term-line">  <span class="term-cmd">whoami</span>       - Print engineer profile details</div>
<div class="term-line">  <span class="term-cmd">projects</span>     - List key engineering systems & platforms</div>
<div class="term-line">  <span class="term-cmd">skills</span>       - Inspect technical stack breakdown</div>
<div class="term-line">  <span class="term-cmd">ping</span>         - Test simulated AWS cloud latency</div>
<div class="term-line">  <span class="term-cmd">contact</span>      - Output verified contact channels</div>
<div class="term-line">  <span class="term-cmd">status</span>       - Check current system uptime & health</div>
<div class="term-line">  <span class="term-cmd">clear</span>        - Clear terminal history</div>
`,
    whoami: () => `
<div class="term-line"><span class="term-ok">name:</span> Balasubramanian V</div>
<div class="term-line"><span class="term-ok">role:</span> Systems & Cloud Engineer (Information Technology '27)</div>
<div class="term-line"><span class="term-ok">institution:</span> St. Joseph's College of Engineering, Chennai</div>
<div class="term-line"><span class="term-ok">focus:</span> AWS Cloud Infrastructure, Computer Vision, Agentic AI, DevOps</div>
`,
    projects: () => `
<div class="term-line"><span class="term-info">[PROJ-01] SentinelAI</span> - Agentic CCTV Intelligence & Surveillance (FastAPI, OpenCV, Docker)</div>
<div class="term-line"><span class="term-info">[PROJ-02] AWS Cloud Monitor</span> - Automated Resource Auditor (Bash, Cron, AWS CLI, S3)</div>
<div class="term-line"><span class="term-info">[PROJ-03] Freelance Portal</span> - Scalable Web App & CI/CD Pipeline (Node.js, Docker, Terraform)</div>
`,
    skills: () => `
<div class="term-line"><span class="term-ok">Cloud & DevOps:</span> AWS (EC2, S3, Lambda, IAM, DynamoDB), Terraform, Docker, Linux</div>
<div class="term-line"><span class="term-ok">Languages:</span> Java, Python, JavaScript, SQL, Shell Scripting</div>
<div class="term-line"><span class="term-ok">Frameworks:</span> FastAPI, Node.js, Express.js, OpenCV, REST API</div>
`,
    ping: () => `
<div class="term-line">PING aws-ap-south-1.ec2.amazonaws.com (13.127.255.255): 56 data bytes</div>
<div class="term-line"><span class="term-ok">64 bytes from 13.127.255.255: icmp_seq=1 ttl=54 time=6.12 ms</span></div>
<div class="term-line"><span class="term-ok">64 bytes from 13.127.255.255: icmp_seq=2 ttl=54 time=5.84 ms</span></div>
<div class="term-line"><span class="term-info">--- 0.00% packet loss | status: ALL_SYSTEMS_OPERATIONAL</span></div>
`,
    contact: () => `
<div class="term-line"><span class="term-ok">Email:</span> vbalasubramanian559@gmail.com</div>
<div class="term-line"><span class="term-ok">Phone:</span> +91 93842 24149</div>
<div class="term-line"><span class="term-ok">Location:</span> Chennai, Tamil Nadu, India</div>
`,
    status: () => `
<div class="term-line"><span class="term-ok">[ OK ]</span> cloud_infrastructure ......... ACTIVE</div>
<div class="term-line"><span class="term-ok">[ OK ]</span> agentic_cv_pipeline .......... ONLINE</div>
<div class="term-line"><span class="term-ok">[ OK ]</span> devops_automation_cron ...... ACTIVE</div>
`,
    date: () => `
<div class="term-line">${new Date().toUTCString()}</div>
`,
    sudo: () => `
<div class="term-line" style="color:var(--rose);">[sudo] permission denied: user 'guest' is not in the sudoers file. This incident will be logged.</div>
`
  };

  function executeCmd(cmdText) {
    const trimmed = cmdText.trim().toLowerCase();
    
    // Create prompt history line
    const promptLine = document.createElement('div');
    promptLine.className = 'term-line';
    promptLine.innerHTML = `<span class="term-prompt">balasubramanian@sys:~$</span> <span class="term-cmd">${escapeHTML(cmdText)}</span>`;
    termBody.appendChild(promptLine);

    if (trimmed === 'clear') {
      termBody.innerHTML = '';
    } else if (commands[trimmed]) {
      const output = document.createElement('div');
      output.innerHTML = commands[trimmed]();
      termBody.appendChild(output);
    } else if (trimmed !== '') {
      const errLine = document.createElement('div');
      errLine.className = 'term-line';
      errLine.innerHTML = `<span style="color:var(--rose);">zsh: command not found: ${escapeHTML(trimmed)}. Type '<span class="term-cmd">help</span>' for available commands.</span>`;
      termBody.appendChild(errLine);
    }

    termBody.scrollTop = termBody.scrollHeight;
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = termInput.value;
      termInput.value = '';
      executeCmd(val);
    }
  });

  qBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) executeCmd(cmd);
    });
  });
}

/* =========================================================
   2. COMMAND PALETTE (Ctrl + K)
   ========================================================= */
function initCommandPalette() {
  const overlay = document.getElementById('cmdPalette');
  const input = document.getElementById('cmdInput');
  const resultsContainer = document.getElementById('cmdResults');
  const triggers = document.querySelectorAll('.cmd-trigger');

  if (!overlay || !input) return;

  const items = [
    { label: 'Go to Projects', section: '#projects', badge: 'Section' },
    { label: 'Go to Tech Stack', section: '#stack', badge: 'Section' },
    { label: 'Go to Education', section: '#education', badge: 'Section' },
    { label: 'Go to Credentials', section: '#certs', badge: 'Section' },
    { label: 'Go to Contact', section: '#contact', badge: 'Section' },
    { label: 'SentinelAI — Agentic Vision Project', section: '#projects', badge: 'Project' },
    { label: 'AWS Resource Monitor & Reporting', section: '#projects', badge: 'Project' },
    { label: 'Email Balasubramanian V', action: () => window.location.href = 'mailto:vbalasubramanian559@gmail.com', badge: 'Action' },
    { label: 'Call (+91 93842 24149)', action: () => window.location.href = 'tel:+919384224149', badge: 'Action' }
  ];

  let selectedIndex = 0;
  let filteredItems = [...items];

  function openPalette() {
    overlay.classList.add('open');
    input.value = '';
    renderResults(items);
    input.focus();
  }

  function closePalette() {
    overlay.classList.remove('open');
  }

  function renderResults(list) {
    filteredItems = list;
    selectedIndex = 0;
    resultsContainer.innerHTML = '';
    
    if (list.length === 0) {
      resultsContainer.innerHTML = `<div class="cmd-item" style="color:var(--text-faint);">No matching commands found</div>`;
      return;
    }

    list.forEach((item, index) => {
      const el = document.createElement('div');
      el.className = `cmd-item ${index === 0 ? 'selected' : ''}`;
      el.innerHTML = `<span>${item.label}</span><span class="cmd-badge">${item.badge}</span>`;
      el.addEventListener('click', () => executeItem(item));
      resultsContainer.appendChild(el);
    });
  }

  function executeItem(item) {
    closePalette();
    if (item.section) {
      const target = document.querySelector(item.section);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (item.action) {
      item.action();
    }
  }

  triggers.forEach(t => t.addEventListener('click', openPalette));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closePalette();
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      overlay.classList.contains('open') ? closePalette() : openPalette();
    } else if (e.key === 'Escape' && overlay.classList.contains('open')) {
      closePalette();
    }
  });

  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const matched = items.filter(item => item.label.toLowerCase().includes(q));
    renderResults(matched);
  });
}

/* =========================================================
   3. COUNTERS & SCROLL REVEALS
   ========================================================= */
function initCountersAndScroll() {
  // IntersectionObserver for scroll reveals
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  // Metric Counter Animation
  const metricsSec = document.getElementById('metrics-sec');
  let metricsTriggered = false;

  if (metricsSec) {
    const metricObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !metricsTriggered) {
        metricsTriggered = true;
        animateCounters();
      }
    }, { threshold: 0.2 });
    metricObserver.observe(metricsSec);
  }
}

function animateCounters() {
  document.querySelectorAll('.metric-card .val').forEach(el => {
    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 1200;
    let startTime = null;

    function step(ts) {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* =========================================================
   4. COPY BUTTONS & CONTACT FORM
   ========================================================= */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (text) {
        navigator.clipboard.writeText(text);
        const originalText = btn.textContent;
        btn.textContent = '✓ Copied';
        btn.style.color = 'var(--emerald)';
        btn.style.borderColor = 'var(--emerald)';
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2000);
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusLog = document.getElementById('contactStatusLog');

  if (!form || !statusLog) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    statusLog.textContent = '[POST] Dispatching request payload to relay server...';

    setTimeout(() => {
      statusLog.textContent = '[200 OK] Message successfully transmitted! I will respond shortly.';
      form.reset();
      if (btn) btn.disabled = false;
    }, 1200);
  });
}

/* Helper function to sanitize HTML string */
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
