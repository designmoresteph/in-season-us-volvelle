// ============================================================================
// IN SEASON — U.S. SEASONAL VOLVELLE MAKER (APP CONTROLLER)
// Zero-backend, zero-save interactive customizer + 1:1 PDF print flow
// ============================================================================

(function () {
  const MAX_CUSTOM_ITEMS = 3;

  const state = {
    stateCode: 'CA',
    subregionId: 'norcal',
    regionOverride: 'california',
    coverSubtitle: 'NORTHERN CALIFORNIA',
    coverColor: '#435E35',
    factLines: [...window.US_STATES_BY_CODE.CA.fact],
    includeIds: [],
    excludeIds: [],
    customItems: [], // { id, name, type, dataUrl, months }
    spinAngle: 0,
    viewMode: '2d',
    splitMM: 56,
    filterType: 'all',
    searchQuery: '',
    printOpts: { cutlines: true, hatch: true, crosshairs: true },
    previewOpen: false
  };

  // Modal draft state
  let modalDraftDataUrl = '';
  let modalDraftMonths = [5, 6, 7];

  // --- DOM REFERENCES ---
  const el = {
    stateSelect: document.getElementById('state-select'),
    subregionGroup: document.getElementById('subregion-group'),
    subregionPills: document.getElementById('subregion-pills'),
    quickStates: document.getElementById('quick-states'),
    wheel2dHost: document.getElementById('wheel-2d-host'),
    wheel3dHost: document.getElementById('wheel-3d-host'),
    isoTopHost: document.getElementById('iso-top-host'),
    isoBaseHost: document.getElementById('iso-base-host'),
    isoSplitSlider: document.getElementById('iso-split-slider'),
    isoSplitVal: document.getElementById('iso-split-val'),
    stageReadout: document.getElementById('stage-month-readout'),
    monthStrip: document.getElementById('month-strip'),
    btnView2d: document.getElementById('btn-view-2d'),
    btnView3d: document.getElementById('btn-view-3d'),
    produceSearch: document.getElementById('produce-search'),
    produceList: document.getElementById('produce-list'),
    overrideSummary: document.getElementById('override-summary'),
    includeChipsWrap: document.getElementById('include-chips-wrap'),
    excludeChipsWrap: document.getElementById('exclude-chips-wrap'),
    includeChips: document.getElementById('include-chips'),
    excludeChips: document.getElementById('exclude-chips'),
    customCountLabel: document.getElementById('custom-count-label'),
    btnOpenCustomModal: document.getElementById('btn-open-custom-modal'),
    coverSubtitleInput: document.getElementById('cover-subtitle-input'),
    coverSwatches: document.getElementById('cover-swatches'),
    coverFactInput: document.getElementById('cover-fact-input'),
    optCutlines: document.getElementById('opt-cutlines'),
    optHatch: document.getElementById('opt-hatch'),
    optCrosshairs: document.getElementById('opt-crosshairs'),
    btnPrintPdf: document.getElementById('btn-print-pdf'),
    navPrintBtn: document.getElementById('nav-print-btn'),
    btnToggleSheets: document.getElementById('btn-toggle-sheets'),
    btnClosePreview: document.getElementById('btn-close-preview'),
    btnPreviewPrint: document.getElementById('btn-preview-print'),
    printPreviewWrapper: document.getElementById('print-preview-wrapper'),
    printSheetsHost: document.getElementById('print-sheets-host'),
    // Modal
    customModal: document.getElementById('custom-modal'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    btnSaveCustom: document.getElementById('btn-save-custom'),
    customNameInput: document.getElementById('custom-name-input'),
    customTypeSelect: document.getElementById('custom-type-select'),
    customMonthsGrid: document.getElementById('custom-months-grid'),
    customFileInput: document.getElementById('custom-file-input'),
    customFileLabel: document.getElementById('custom-file-label'),
    nanoPromptPreview: document.getElementById('nano-prompt-preview'),
    btnCopyPrompt: document.getElementById('btn-copy-prompt'),
    geminiApiKey: document.getElementById('gemini-api-key'),
    btnGenerateNano: document.getElementById('btn-generate-nano'),
    nanoStatus: document.getElementById('nano-status')
  };

  function normAngle(deg) {
    return ((Math.round(deg) % 360) + 360) % 360;
  }

  function getActiveMonthIdx() {
    const a = normAngle(state.spinAngle);
    return Math.round(a / 30) % 12;
  }

  function splitFactText(text) {
    const rawLines = String(text || '').split(/\n/).map(s => s.trim()).filter(Boolean);
    if (rawLines.length >= 2) return rawLines.slice(0, 4);
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > 30 && lines.length < 3) {
        lines.push(cur.trim());
        cur = w;
      } else {
        cur = (cur + ' ' + w).trim();
      }
    });
    if (cur) lines.push(cur);
    return lines.slice(0, 4);
  }

  // --- INITIALIZE STATIC CONTROLS ---
  function initControls() {
    // 1. State dropdown (50 states + DC)
    el.stateSelect.innerHTML = window.US_STATES.map(s =>
      `<option value="${s.code}" ${s.code === state.stateCode ? 'selected' : ''}>${s.name} (${s.code})</option>`
    ).join('');

    // 2. Cover color swatches
    el.coverSwatches.innerHTML = window.COVER_PALETTES.map(p => `
      <button type="button" class="swatch-btn ${p.hex === state.coverColor ? 'is-active' : ''}" data-color="${p.hex}">
        <span class="swatch-dot" style="background:${p.hex}"></span>${p.name}
      </button>
    `).join('');

    // 3. Cover inputs
    el.coverSubtitleInput.value = state.coverSubtitle;
    el.coverFactInput.value = state.factLines.join('\n');

    // 4. Month strip
    el.monthStrip.innerHTML = window.MONTH_NAMES.map((m, i) =>
      `<button type="button" class="month-btn" data-m="${i}">${m.slice(0, 3)}</button>`
    ).join('');

    // 5. Custom modal months
    renderModalMonths();
  }

  // --- RENDER WHEEL + PRINT SHEETS ---
  function renderWheel() {
    const activeIdx = getActiveMonthIdx();
    const angle = normAngle(state.spinAngle);
    el.stageReadout.textContent = `${window.MONTH_NAMES[activeIdx]} · ${angle}°`;

    // 2D Composite SVG
    el.wheel2dHost.innerHTML = window.VolvelleEngine.renderComposite2DSVG(state, 'v2d');

    // 3D Isometric Stack SVGs
    el.isoBaseHost.innerHTML = window.VolvelleEngine.renderLayerSVG(state, 'base', 'iso-b', false);
    el.isoTopHost.innerHTML = window.VolvelleEngine.renderLayerSVG(state, 'cover', 'iso-c', false);
    updateIsoTransform();

    // Active month highlight
    el.monthStrip.querySelectorAll('.month-btn').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.dataset.m) === activeIdx);
    });

    // Quick state highlight
    el.quickStates.querySelectorAll('.chip-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.state === state.stateCode);
    });

    // Always keep print sheets in sync for instant 1-click PDF export
    el.printSheetsHost.innerHTML = window.VolvelleEngine.renderPrintDossierHTML(state, state.printOpts);
  }

  function updateIsoTransform() {
    const sep = state.splitMM * 0.85;
    el.isoBaseHost.style.transform = `translateY(${sep}px) rotateX(55deg) rotateZ(-16deg)`;
    el.isoTopHost.style.transform = `translateY(${-sep}px) rotateX(55deg) rotateZ(-16deg)`;
    el.isoSplitVal.textContent = `${state.splitMM} MM`;
  }

  // --- RENDER PRODUCE PICKER & INCLUDE/EXCLUDE CHIPS ---
  function renderProduceUI() {
    const allItems = [...state.customItems, ...window.PRODUCE_CATALOG];
    const catalogMap = Object.fromEntries(allItems.map(i => [i.id, i]));
    const incSet = new Set(state.includeIds);
    const excSet = new Set(state.excludeIds);

    // Override summary chips
    const hasInc = state.includeIds.length > 0;
    const hasExc = state.excludeIds.length > 0;
    el.overrideSummary.style.display = (hasInc || hasExc) ? 'flex' : 'none';
    el.includeChipsWrap.style.display = hasInc ? 'flex' : 'none';
    el.excludeChipsWrap.style.display = hasExc ? 'flex' : 'none';

    el.includeChips.innerHTML = state.includeIds.map(id => {
      const item = catalogMap[id];
      return item ? `<span class="tag-chip is-include">+ ${item.name} <button type="button" data-remove-inc="${id}" aria-label="Remove">&times;</button></span>` : '';
    }).join('');

    el.excludeChips.innerHTML = state.excludeIds.map(id => {
      const item = catalogMap[id];
      return item ? `<span class="tag-chip is-exclude">&minus; ${item.name} <button type="button" data-remove-exc="${id}" aria-label="Remove">&times;</button></span>` : '';
    }).join('');

    // Filtered catalog list
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = allItems.filter(item => {
      if (state.filterType !== 'all' && item.type !== state.filterType) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return true;
    });

    if (!filtered.length) {
      el.produceList.innerHTML = `<div style="padding:18px;text-align:center;color:#6B6B68;font-size:12.5px;">No matching produce found. Use <strong>+ Custom Item</strong> below to add it.</div>`;
    } else {
      el.produceList.innerHTML = filtered.map(item => {
        const isInc = incSet.has(item.id);
        const isExc = excSet.has(item.id);
        const src = item.dataUrl || item.file;
        const thumb = src
          ? `<img class="produce-thumb" src="${src}" alt="" loading="lazy" />`
          : `<span class="produce-thumb-badge">${item.name.slice(0, 2).toUpperCase()}</span>`;
        const tag = item.isCustom ? 'CUSTOM' : (item.type === 'fruit' ? 'FRUIT' : 'VEG');
        return `
          <div class="produce-row">
            <div class="produce-row-info">
              ${thumb}
              <div>
                <div class="produce-name">${item.name}</div>
                <div class="produce-meta">${tag}</div>
              </div>
            </div>
            <div class="produce-actions">
              <button type="button" class="mini-toggle ${isInc ? 'is-inc-active' : ''}" data-inc="${item.id}">+ Include</button>
              <button type="button" class="mini-toggle ${isExc ? 'is-exc-active' : ''}" data-exc="${item.id}">&minus; Exclude</button>
            </div>
          </div>`;
      }).join('');
    }

    // Update custom item counter
    el.customCountLabel.textContent = `${state.customItems.length}/${MAX_CUSTOM_ITEMS}`;
    el.btnOpenCustomModal.disabled = state.customItems.length >= MAX_CUSTOM_ITEMS;
    el.btnOpenCustomModal.textContent = state.customItems.length >= MAX_CUSTOM_ITEMS ? 'Limit Reached (3/3)' : '+ Custom Item';
  }

  // --- SUB-REGION PICKER FOR LARGE MULTI-CLIMATE STATES (CA, TX, FL, WA) ---
  function renderSubregions() {
    const subs = window.STATE_SUBREGIONS && window.STATE_SUBREGIONS[state.stateCode];
    if (!subs || !subs.length) {
      el.subregionGroup.style.display = 'none';
      el.subregionPills.innerHTML = '';
      return;
    }
    el.subregionGroup.style.display = 'block';
    el.subregionPills.innerHTML = subs.map(sub => `
      <button type="button" class="chip-btn ${sub.id === state.subregionId ? 'is-active' : ''}" data-subregion="${sub.id}">${sub.label}</button>
    `).join('');
  }

  function selectSubregion(subId) {
    const subs = window.STATE_SUBREGIONS && window.STATE_SUBREGIONS[state.stateCode];
    const sub = subs && subs.find(s => s.id === subId);
    if (!sub) return;
    state.subregionId = sub.id;
    state.regionOverride = sub.region;
    state.coverSubtitle = sub.subtitle;
    state.factLines = [...sub.fact];
    el.coverSubtitleInput.value = state.coverSubtitle;
    el.coverFactInput.value = state.factLines.join('\n');
    renderSubregions();
    renderWheel();
  }

  // --- STATE SELECTION HANDLER ---
  function selectUSState(code) {
    const st = window.US_STATES_BY_CODE[code];
    if (!st) return;
    state.stateCode = code;
    const subs = window.STATE_SUBREGIONS && window.STATE_SUBREGIONS[code];
    if (subs && subs.length) {
      state.subregionId = subs[0].id;
      state.regionOverride = subs[0].region;
      state.coverSubtitle = subs[0].subtitle;
      state.factLines = [...subs[0].fact];
    } else {
      state.subregionId = '';
      state.regionOverride = '';
      state.coverSubtitle = (st.subtitle || st.name).toUpperCase();
      state.factLines = [...st.fact];
    }
    el.stateSelect.value = code;
    el.coverSubtitleInput.value = state.coverSubtitle;
    el.coverFactInput.value = state.factLines.join('\n');
    renderSubregions();
    renderWheel();
  }

  // --- POINTER DRAG TO SPIN ---
  function setupWheelDrag() {
    let dragging = false;
    let startPointerAngle = 0;
    let startSpin = 0;

    function getPointerAngle(evt) {
      const rect = el.wheel2dHost.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return Math.atan2(evt.clientY - cy, evt.clientX - cx) * (180 / Math.PI);
    }

    el.wheel2dHost.addEventListener('pointerdown', evt => {
      dragging = true;
      startPointerAngle = getPointerAngle(evt);
      startSpin = state.spinAngle;
      el.wheel2dHost.setPointerCapture(evt.pointerId);
    });

    el.wheel2dHost.addEventListener('pointermove', evt => {
      if (!dragging) return;
      const curAngle = getPointerAngle(evt);
      const delta = curAngle - startPointerAngle;
      state.spinAngle = startSpin - delta;
      renderWheel();
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      // Gently snap to nearest 30° month wedge
      state.spinAngle = Math.round(state.spinAngle / 30) * 30;
      renderWheel();
    };

    el.wheel2dHost.addEventListener('pointerup', stopDrag);
    el.wheel2dHost.addEventListener('pointercancel', stopDrag);
  }

  // --- CUSTOM PRODUCE MODAL ---
  function renderModalMonths() {
    el.customMonthsGrid.innerHTML = window.MONTH_NAMES.map((m, i) => `
      <button type="button" class="mcheck-btn ${modalDraftMonths.includes(i) ? 'is-selected' : ''}" data-cm="${i}">${m.slice(0, 3)}</button>
    `).join('');
  }

  function updateNanoPrompt() {
    const nm = el.customNameInput.value.trim() || '[produce]';
    el.nanoPromptPreview.textContent = `Side-profile botanical risograph & speckled gouache illustration of a single fresh ${nm}, warm matte paper ink, isolated on pure transparent background, no shadow, no text.`;
  }

  function openCustomModal() {
    if (state.customItems.length >= MAX_CUSTOM_ITEMS) return;
    modalDraftDataUrl = '';
    modalDraftMonths = [5, 6, 7];
    el.customNameInput.value = '';
    el.customTypeSelect.value = 'fruit';
    el.customFileInput.value = '';
    el.customFileLabel.textContent = 'Upload transparent PNG sprite (or leave blank for monogram badge)';
    el.nanoStatus.textContent = '';
    renderModalMonths();
    updateNanoPrompt();
    el.customModal.classList.add('is-open');
    el.customModal.setAttribute('aria-hidden', 'false');
    el.customNameInput.focus();
  }

  function closeCustomModal() {
    el.customModal.classList.remove('is-open');
    el.customModal.setAttribute('aria-hidden', 'true');
  }

  async function generateWithGemini() {
    const apiKey = el.geminiApiKey.value.trim();
    const name = el.customNameInput.value.trim();
    if (!name) {
      el.nanoStatus.textContent = 'Enter a produce name first.';
      return;
    }
    if (!apiKey) {
      el.nanoStatus.textContent = 'Paste a Gemini API key above, or copy the prompt and upload a PNG.';
      return;
    }
    el.nanoStatus.textContent = 'Generating botanical risograph illustration...';
    el.btnGenerateNano.disabled = true;
    try {
      const prompt = el.nanoPromptPreview.textContent;
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp-image-generation:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['IMAGE', 'TEXT'] }
        })
      });
      const json = await res.json();
      const parts = json?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find(p => p.inlineData && p.inlineData.data);
      if (!imgPart) {
        throw new Error(json?.error?.message || 'No image returned. Try copying the prompt into Nano Banana directly.');
      }
      modalDraftDataUrl = `data:${imgPart.inlineData.mimeType || 'image/png'};base64,${imgPart.inlineData.data}`;
      el.customFileLabel.textContent = `Generated sprite ready for "${name}" ✓`;
      el.nanoStatus.textContent = 'Illustration generated! Click "Add to Wheel" below.';
    } catch (err) {
      el.nanoStatus.textContent = `Could not generate: ${err.message}`;
    } finally {
      el.btnGenerateNano.disabled = false;
    }
  }

  // --- EVENT LISTENERS ---
  function bindEvents() {
    el.stateSelect.addEventListener('change', e => selectUSState(e.target.value));

    el.quickStates.addEventListener('click', e => {
      const btn = e.target.closest('[data-state]');
      if (btn) selectUSState(btn.dataset.state);
    });

    el.monthStrip.addEventListener('click', e => {
      const btn = e.target.closest('[data-m]');
      if (!btn) return;
      state.spinAngle = Number(btn.dataset.m) * 30;
      renderWheel();
    });

    el.btnView2d.addEventListener('click', () => {
      state.viewMode = '2d';
      el.btnView2d.classList.add('is-active');
      el.btnView3d.classList.remove('is-active');
      el.wheel2dHost.style.display = 'flex';
      el.wheel3dHost.style.display = 'none';
    });

    el.btnView3d.addEventListener('click', () => {
      state.viewMode = '3d';
      el.btnView3d.classList.add('is-active');
      el.btnView2d.classList.remove('is-active');
      el.wheel2dHost.style.display = 'none';
      el.wheel3dHost.style.display = 'flex';
      updateIsoTransform();
    });

    el.isoSplitSlider.addEventListener('input', e => {
      state.splitMM = Number(e.target.value);
      updateIsoTransform();
    });

    // Search & filter produce
    el.produceSearch.addEventListener('input', e => {
      state.searchQuery = e.target.value;
      renderProduceUI();
    });

    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filterType = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('is-active', b === btn));
        renderProduceUI();
      });
    });

    // Include / Exclude clicks
    el.produceList.addEventListener('click', e => {
      const incBtn = e.target.closest('[data-inc]');
      const excBtn = e.target.closest('[data-exc]');
      if (incBtn) {
        const id = incBtn.dataset.inc;
        state.excludeIds = state.excludeIds.filter(x => x !== id);
        if (state.includeIds.includes(id)) {
          state.includeIds = state.includeIds.filter(x => x !== id);
        } else {
          state.includeIds.push(id);
        }
        renderProduceUI();
        renderWheel();
      } else if (excBtn) {
        const id = excBtn.dataset.exc;
        state.includeIds = state.includeIds.filter(x => x !== id);
        if (state.excludeIds.includes(id)) {
          state.excludeIds = state.excludeIds.filter(x => x !== id);
        } else {
          state.excludeIds.push(id);
        }
        renderProduceUI();
        renderWheel();
      }
    });

    // Remove chips
    el.overrideSummary.addEventListener('click', e => {
      const rInc = e.target.closest('[data-remove-inc]');
      const rExc = e.target.closest('[data-remove-exc]');
      if (rInc) {
        state.includeIds = state.includeIds.filter(x => x !== rInc.dataset.removeInc);
        renderProduceUI();
        renderWheel();
      } else if (rExc) {
        state.excludeIds = state.excludeIds.filter(x => x !== rExc.dataset.removeExc);
        renderProduceUI();
        renderWheel();
      }
    });

    // Cover customization
    el.coverSubtitleInput.addEventListener('input', e => {
      state.coverSubtitle = e.target.value;
      renderWheel();
    });

    el.coverSwatches.addEventListener('click', e => {
      const btn = e.target.closest('[data-color]');
      if (!btn) return;
      state.coverColor = btn.dataset.color;
      el.coverSwatches.querySelectorAll('.swatch-btn').forEach(b => b.classList.toggle('is-active', b === btn));
      renderWheel();
    });

    el.coverFactInput.addEventListener('input', e => {
      state.factLines = splitFactText(e.target.value);
      renderWheel();
    });

    // Print options
    const syncPrintOpts = () => {
      state.printOpts.cutlines = el.optCutlines.checked;
      state.printOpts.hatch = el.optHatch.checked;
      state.printOpts.crosshairs = el.optCrosshairs.checked;
      renderWheel();
    };
    el.optCutlines.addEventListener('change', syncPrintOpts);
    el.optHatch.addEventListener('change', syncPrintOpts);
    el.optCrosshairs.addEventListener('change', syncPrintOpts);

    // Print triggers (zero save — straight to native 1:1 PDF print)
    const triggerPrint = () => {
      el.printSheetsHost.innerHTML = window.VolvelleEngine.renderPrintDossierHTML(state, state.printOpts);
      window.print();
    };
    el.btnPrintPdf.addEventListener('click', triggerPrint);
    el.navPrintBtn.addEventListener('click', triggerPrint);
    el.btnPreviewPrint.addEventListener('click', triggerPrint);

    // Inline Print Sheets Preview Toggle
    el.btnToggleSheets.addEventListener('click', () => {
      state.previewOpen = !state.previewOpen;
      el.printPreviewWrapper.classList.toggle('is-visible', state.previewOpen);
      el.btnToggleSheets.textContent = state.previewOpen ? 'Hide Print Sheets' : 'Preview 3 Print Sheets';
      if (state.previewOpen) {
        el.printPreviewWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    el.btnClosePreview.addEventListener('click', () => {
      state.previewOpen = false;
      el.printPreviewWrapper.classList.remove('is-visible');
      el.btnToggleSheets.textContent = 'Preview 3 Print Sheets';
    });

    // Modal controls
    el.btnOpenCustomModal.addEventListener('click', openCustomModal);
    el.btnCloseModal.addEventListener('click', closeCustomModal);
    el.btnCancelModal.addEventListener('click', closeCustomModal);
    el.customModal.addEventListener('click', e => {
      if (e.target === el.customModal) closeCustomModal();
    });

    el.customNameInput.addEventListener('input', updateNanoPrompt);

    el.customMonthsGrid.addEventListener('click', e => {
      const btn = e.target.closest('[data-cm]');
      if (!btn) return;
      const m = Number(btn.dataset.cm);
      if (modalDraftMonths.includes(m)) {
        if (modalDraftMonths.length > 1) modalDraftMonths = modalDraftMonths.filter(x => x !== m);
      } else {
        modalDraftMonths.push(m);
      }
      renderModalMonths();
    });

    el.customFileInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        modalDraftDataUrl = reader.result;
        el.customFileLabel.textContent = `Loaded: ${file.name} ✓`;
      };
      reader.readAsDataURL(file);
    });

    el.btnCopyPrompt.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(el.nanoPromptPreview.textContent);
        el.btnCopyPrompt.textContent = 'Copied ✓';
        setTimeout(() => { el.btnCopyPrompt.textContent = 'Copy Prompt'; }, 1500);
      } catch (_) {}
    });

    el.subregionPills.addEventListener('click', e => {
      const btn = e.target.closest('[data-subregion]');
      if (btn) selectSubregion(btn.dataset.subregion);
    });

    el.btnGenerateNano.addEventListener('click', generateWithGemini);

    el.btnSaveCustom.addEventListener('click', () => {
      const name = el.customNameInput.value.trim();
      if (!name) {
        el.customNameInput.focus();
        return;
      }
      const id = `custom_${Date.now()}`;
      state.customItems.push({
        id,
        name,
        type: el.customTypeSelect.value,
        dataUrl: modalDraftDataUrl,
        months: [...modalDraftMonths].sort((a, b) => a - b),
        isCustom: true
      });
      state.includeIds.push(id);
      closeCustomModal();
      renderProduceUI();
      renderWheel();
    });
  }

  // --- BOOT ---
  initControls();
  setupWheelDrag();
  bindEvents();
  renderSubregions();
  renderProduceUI();
  renderWheel();
})();
