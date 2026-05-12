/* ============================================
   app.js — Hackathon Social Playbook Frontend
   ============================================ */

const API_BASE = window.location.origin;

let currentPlaybook = '';

// ── Form Submission ──────────────────────────
document.getElementById('playbook-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const form = e.target;
  const data = {
    projectName:    form.projectName.value.trim(),
    whatItDoes:     form.whatItDoes.value.trim(),
    whoItsFor:      form.whoItsFor.value.trim(),
    techStack:      form.techStack.value.trim(),
    teamBackground: form.teamBackground.value.trim() || undefined,
  };

  // Validate required fields
  let valid = true;
  ['projectName', 'whatItDoes', 'whoItsFor', 'techStack'].forEach(field => {
    const el = document.getElementById(field);
    if (!data[field]) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });
  if (!valid) return;

  showLoading();
  startLoadingAnimation();

  try {
    const res = await fetch(`${API_BASE}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const json = await res.json();

    if (!res.ok) {
      showError(json.error || 'Request failed. Please try again.');
      return;
    }

    currentPlaybook = json.playbook;
    showResult(json.projectName, json.playbook);

  } catch (err) {
    showError('Could not reach the server. Make sure it is running at ' + API_BASE);
  }
});

// ── View Management ───────────────────────────
function showLoading() {
  hide('form-section');
  show('loading-section');
  hide('result-section');
  hide('error-section');
}

function showResult(projectName, playbook) {
  hide('loading-section');
  show('result-section');
  document.getElementById('result-project-name').textContent = projectName;
  document.getElementById('playbook-content').innerHTML = markdownToHtml(playbook);
  document.getElementById('result-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showError(msg) {
  hide('loading-section');
  show('error-section');
  document.getElementById('error-msg').textContent = msg;
}

function resetForm() {
  hide('result-section');
  show('form-section');
  document.getElementById('form-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetToForm() {
  hide('error-section');
  show('form-section');
}

function show(id) { document.getElementById(id).style.display = ''; }
function hide(id) { document.getElementById(id).style.display = 'none'; }

// ── Loading Animation ────────────────────────
const STEP_DELAYS = [0, 4000, 9000, 15000];

function startLoadingAnimation() {
  const steps = document.querySelectorAll('.loading-step');
  steps.forEach((s, i) => {
    s.className = 'loading-step';
    if (i === 0) s.classList.add('active');
  });

  STEP_DELAYS.forEach((delay, i) => {
    if (i === 0) return;
    setTimeout(() => {
      steps[i - 1].className = 'loading-step done';
      if (steps[i]) steps[i].classList.add('active');
    }, delay);
  });
}

// ── Copy Actions ─────────────────────────────
function copyPlaybook() {
  if (!currentPlaybook) return;
  navigator.clipboard.writeText(currentPlaybook).then(() => {
    const btn = document.getElementById('copy-btn');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>Copied!</span>';
    btn.style.borderColor = 'rgba(20,241,149,0.4)';
    btn.style.color = '#14F195';
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.borderColor = '';
      btn.style.color = '';
    }, 2000);
  });
}

function copyCode(elementId) {
  const el = document.getElementById(elementId);
  const text = el.textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = el.closest('.code-block').querySelector('.code-copy-btn');
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    btn.style.color = '#14F195';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.color = '';
    }, 2000);
  });
}

// ── Inline Markdown Renderer ─────────────────
function markdownToHtml(md) {
  // Escape HTML first (except we'll selectively un-escape)
  let html = md
    // Headers
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    // Horizontal rules
    .replace(/^---$/gm, '<hr/>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // Blockquote
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    // Unordered list items
    .replace(/^[-*] (.+)$/gm, '<li>$1</li>')
    // Ordered list items
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    // Paragraphs (blank lines)
    .replace(/\n\n+/g, '\n\n')
    .split('\n\n')
    .map(block => {
      block = block.trim();
      if (!block) return '';
      if (block.startsWith('<h') || block.startsWith('<hr') || block.startsWith('<blockquote')) return block;
      if (block.includes('<li>')) return `<ul>${block}</ul>`;
      return `<p>${block.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('\n');

  return html;
}

// ── Remove error class on input ───────────────
document.querySelectorAll('.field-input').forEach(input => {
  input.addEventListener('input', () => input.classList.remove('error'));
});
