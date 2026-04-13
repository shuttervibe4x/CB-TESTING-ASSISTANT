// ============================================================
//  breaker-info.js — Page 1: Breaker Information Renderer
//  Reads from: BREAKER_INFO, COIL_RELAY_SPECS, TEST_LIMITS_TABLE (data.js)
// ============================================================

function renderBreakerInfo() {
  const container = document.getElementById('pg-select');
  if (!container) return;

  // Nameplate table rows
  const nameplateRows = BREAKER_INFO.nameplate.map(row =>
    `<tr><td>${row.param}</td><td class="mono">${row.bold ? '<strong>' + row.value + '</strong>' : row.value}</td></tr>`
  ).join('');

  // Coil & Relay table rows
  const coilRows = COIL_RELAY_SPECS.map(row =>
    `<tr><td class="mono"><strong>${row.designation}</strong></td><td>${row.description}</td><td class="mono">${row.rating}</td></tr>`
  ).join('');

  // Test limits table rows
  const limitsRows = TEST_LIMITS_TABLE.map(row =>
    `<tr>
      <td>${row.test}</td>
      <td class="mono ${row.min !== '—' && row.min !== '>100' ? 'pass' : ''}">${row.min}</td>
      <td class="mono ${row.max !== '—' ? 'fail' : ''}">${row.max}</td>
      <td>${row.unit}</td>
      <td>${row.action}</td>
    </tr>`
  ).join('');

  container.innerHTML = `
    <div class="sec-header">
      <div class="sec-chip">MODULE 01</div>
      <div class="sec-title">Breaker Information — 400kV CGL SFM-40S</div>
      <div class="sec-line"></div>
    </div>

    <div class="g2" style="margin-bottom:18px;">
      <!-- Nameplate Data -->
      <div class="card">
        <div class="card-head"><span class="card-icon">🏷️</span><span class="card-title">NAMEPLATE DATA — From Drawing (Page 4/5)</span></div>
        <div class="card-body">
          <table class="tbl">
            <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
            <tbody>${nameplateRows}</tbody>
          </table>
        </div>
      </div>

      <!-- Coil & Relay Data + Test Limits -->
      <div>
        <div class="card" style="margin-bottom:16px;">
          <div class="card-head"><span class="card-icon">⚙️</span><span class="card-title">COIL & RELAY SPECIFICATIONS (From BOM)</span></div>
          <div class="card-body">
            <table class="tbl">
              <thead><tr><th>Designation</th><th>Description</th><th>Rating</th></tr></thead>
              <tbody>${coilRows}</tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-head"><span class="card-icon">📋</span><span class="card-title">TEST LIMITS — 400kV CGL SFM-40S</span></div>
          <div class="card-body">
            <table class="tbl">
              <thead><tr><th>Test</th><th>Min</th><th>Max</th><th>Unit</th><th>Action if Fail</th></tr></thead>
              <tbody>${limitsRows}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div>

    <div style="text-align:center;">
      <button class="btn btn-primary" onclick="showPage('pg-safety',document.querySelectorAll('.nav-btn')[1])">→ Proceed to Safety Checklist</button>
    </div>
  `;
}
