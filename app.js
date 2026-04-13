// ============================================================
//  app.js — Core Application Logic
//  Navigation, initialization, and shared utilities
// ============================================================

// ── Navigation ──
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');

  // Render pages on first visit (lazy loading)
  if (id === 'pg-select' && !document.getElementById('pg-select').dataset.rendered) {
    renderBreakerInfo();
    document.getElementById('pg-select').dataset.rendered = '1';
  }
  if (id === 'pg-safety' && !document.getElementById('pg-safety').dataset.rendered) {
    renderSafety();
    document.getElementById('pg-safety').dataset.rendered = '1';
  }
  if (id === 'pg-guide' && !document.getElementById('pg-guide').dataset.rendered) {
    renderGuide();
    document.getElementById('pg-guide').dataset.rendered = '1';
  }
  if (id === 'pg-input' && !document.getElementById('pg-input').dataset.rendered) {
    renderEnterResults();
    document.getElementById('pg-input').dataset.rendered = '1';
  }
  if (id === 'pg-result' && !document.getElementById('pg-result').dataset.rendered) {
    renderFaultReport();
    document.getElementById('pg-result').dataset.rendered = '1';
  }
  if (id === 'pg-conn') {
    if (!document.getElementById('pg-conn').dataset.rendered) {
      renderConnections();
      document.getElementById('pg-conn').dataset.rendered = '1';
    }
  }
  if (id === 'pg-chat') {
    if (!document.getElementById('pg-chat').dataset.rendered) {
      renderChatbot();
      document.getElementById('pg-chat').dataset.rendered = '1';
    }
    initChat();
    renderQR();
  }
}

// ── Accordion Toggle (shared utility) ──
function tog(hdr) {
  const body = hdr.nextElementSibling;
  const arr = hdr.querySelector('.facc-arr');
  body.classList.toggle('open');
  if (arr) arr.style.transform = body.classList.contains('open') ? 'rotate(180deg)' : '';
}

// ── Initialization ──
document.addEventListener('DOMContentLoaded', () => {
  // Set header breaker label from data
  const hdrBreaker = document.getElementById('hdrBreaker');
  if (hdrBreaker && BREAKER_INFO) {
    hdrBreaker.textContent = BREAKER_INFO.headerLabel;
  }

  // Render the first page (Breaker Info)
  renderBreakerInfo();
  document.getElementById('pg-select').dataset.rendered = '1';
});
