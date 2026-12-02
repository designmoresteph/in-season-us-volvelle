// ============================================================================
// IN SEASON — U.S. SEASONAL VOLVELLE MAKER (MULTI-STEP WIZARD + FINAL REVEAL)
// Home → Step 1 (Location) → Step 2 (Produce) → Step 3 (Cover) → Final Spin
// ============================================================================

(function () {
  const MAX_CUSTOM_ITEMS = 3;
  const CURRENT_MONTH_IDX = new Date().getMonth();

  // Strict curated allowlist of verified regional edible fruits, vegetables, herbs, mushrooms & nuts
  // Prevents off-topic, NSFW, or prompt-injection inputs from ever being added or sent to Nano Banana
  const VERIFIED_LOCAL_PRODUCE = [
    // Regional Fruits
    { name: 'Pawpaw', type: 'fruit', months: [7, 8, 9] },
    { name: 'Marionberry', type: 'fruit', months: [6, 7] },
    { name: 'Muscadine', type: 'fruit', months: [7, 8, 9] },
    { name: 'Scuppernong', type: 'fruit', months: [7, 8, 9] },
    { name: 'Satsuma', type: 'fruit', months: [10, 11, 0] },
    { name: 'Yuzu', type: 'fruit', months: [10, 11, 0] },
    { name: 'Bergamot', type: 'fruit', months: [11, 0, 1] },
    { name: 'Calamondin', type: 'fruit', months: [10, 11, 0, 1] },
    { name: 'Huckleberry', type: 'fruit', months: [6, 7, 8] },
    { name: 'Cloudberry', type: 'fruit', months: [6, 7] },
    { name: 'Serviceberry', type: 'fruit', months: [5, 6] },
    { name: 'Salmonberry', type: 'fruit', months: [4, 5, 6] },
    { name: 'Thimbleberry', type: 'fruit', months: [5, 6, 7] },
    { name: 'Chokecherry', type: 'fruit', months: [7, 8] },
    { name: 'Mayhaw', type: 'fruit', months: [3, 4] },
    { name: 'Lingonberry', type: 'fruit', months: [7, 8, 9] },
    { name: 'Lychee', type: 'fruit', months: [4, 5, 6] },
    { name: 'Longan', type: 'fruit', months: [6, 7, 8] },
    { name: 'Rambutan', type: 'fruit', months: [6, 7, 8, 9] },
    { name: 'Mamey', type: 'fruit', months: [4, 5, 6, 7] },
    { name: 'Sapodilla', type: 'fruit', months: [1, 2, 3, 4] },
    { name: 'Soursop', type: 'fruit', months: [5, 6, 7, 8] },
    { name: 'Jackfruit', type: 'fruit', months: [5, 6, 7, 8] },
    { name: 'Breadfruit', type: 'fruit', months: [6, 7, 8, 9] },
    { name: 'Pineapple', type: 'fruit', months: [3, 4, 5, 6, 7] },
    { name: 'Banana', type: 'fruit', months: [0, 1, 2, 3, 4, 5] },
    { name: 'Coconut', type: 'fruit', months: [8, 9, 10, 11] },
    { name: 'Black Currant', type: 'fruit', months: [5, 6, 7] },
    { name: 'Crabapple', type: 'fruit', months: [8, 9, 10] },
    { name: 'Damson Plum', type: 'fruit', months: [7, 8] },
    { name: 'Mirabelle', type: 'fruit', months: [7, 8] },
    { name: 'Pomelo', type: 'fruit', months: [11, 0, 1, 2] },
    { name: 'Buddha Hand', type: 'fruit', months: [10, 11, 0] },
    { name: 'Finger Lime', type: 'fruit', months: [8, 9, 10, 11] },
    { name: 'Aronia Berry', type: 'fruit', months: [7, 8, 9] },
    // Regional Vegetables, Herbs, Mushrooms & Nuts
    { name: 'Ramps', type: 'veg', months: [3, 4] },
    { name: 'Hatch Chile', type: 'veg', months: [7, 8, 9] },
    { name: 'Fiddlehead', type: 'veg', months: [3, 4, 5] },
    { name: 'Vidalia Onion', type: 'veg', months: [3, 4, 5, 6] },
    { name: 'Kabocha', type: 'veg', months: [8, 9, 10, 11] },
    { name: 'Honeynut', type: 'veg', months: [8, 9, 10, 11] },
    { name: 'Spaghetti Squash', type: 'veg', months: [8, 9, 10, 11] },
    { name: 'Pattypan', type: 'veg', months: [5, 6, 7, 8] },
    { name: 'Hubbard Squash', type: 'veg', months: [9, 10, 11, 0] },
    { name: 'Celeriac', type: 'veg', months: [9, 10, 11, 0, 1] },
    { name: 'Rutabaga', type: 'veg', months: [9, 10, 11, 0, 1] },
    { name: 'Salsify', type: 'veg', months: [9, 10, 11, 0] },
    { name: 'Sunchoke', type: 'veg', months: [10, 11, 0, 1, 2] },
    { name: 'Burdock', type: 'veg', months: [9, 10, 11] },
    { name: 'Taro', type: 'veg', months: [8, 9, 10, 11] },
    { name: 'Ube', type: 'veg', months: [9, 10, 11, 0] },
    { name: 'Lotus Root', type: 'veg', months: [8, 9, 10, 11] },
    { name: 'Bitter Melon', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Nopales', type: 'veg', months: [3, 4, 5, 6, 7] },
    { name: 'Endive', type: 'veg', months: [10, 11, 0, 1, 2] },
    { name: 'Escarole', type: 'veg', months: [9, 10, 11, 0, 1] },
    { name: 'Tatsoi', type: 'veg', months: [2, 3, 4, 9, 10] },
    { name: 'Mizuna', type: 'veg', months: [2, 3, 4, 9, 10] },
    { name: 'Gai Lan', type: 'veg', months: [2, 3, 4, 9, 10, 11] },
    { name: 'Dandelion', type: 'veg', months: [2, 3, 4, 5] },
    { name: 'Purslane', type: 'veg', months: [5, 6, 7, 8] },
    { name: 'Sorrel', type: 'veg', months: [3, 4, 5, 6] },
    { name: 'Nettles', type: 'veg', months: [2, 3, 4] },
    { name: 'Garlic Scape', type: 'veg', months: [4, 5, 6] },
    { name: 'Lima Bean', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Black-Eyed Pea', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Serrano', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Shishito', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Padrón Pepper', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Fresno Chile', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Horseradish', type: 'veg', months: [9, 10, 11, 2, 3] },
    { name: 'Turmeric', type: 'veg', months: [9, 10, 11, 0] },
    { name: 'Lemongrass', type: 'veg', months: [6, 7, 8, 9] },
    { name: 'Basil', type: 'veg', months: [5, 6, 7, 8, 9] },
    { name: 'Cilantro', type: 'veg', months: [3, 4, 5, 8, 9, 10] },
    { name: 'Mint', type: 'veg', months: [4, 5, 6, 7, 8, 9] },
    { name: 'Dill', type: 'veg', months: [4, 5, 6, 7, 8] },
    { name: 'Chives', type: 'veg', months: [3, 4, 5, 6, 7] },
    { name: 'Sage', type: 'veg', months: [5, 6, 7, 8, 9, 10] },
    { name: 'Rosemary', type: 'veg', months: [0, 1, 2, 9, 10, 11] },
    { name: 'Thyme', type: 'veg', months: [4, 5, 6, 7, 8, 9] },
    { name: 'Tarragon', type: 'veg', months: [4, 5, 6, 7] },
    { name: 'Parsley', type: 'veg', months: [3, 4, 5, 8, 9, 10] },
    { name: 'Oregano', type: 'veg', months: [5, 6, 7, 8, 9] },
    { name: 'Lion’s Mane', type: 'veg', months: [8, 9, 10, 11] },
    { name: 'Oyster Mushroom', type: 'veg', months: [8, 9, 10, 11, 0] },
    { name: 'Maitake', type: 'veg', months: [8, 9, 10] },
    { name: 'Porcini', type: 'veg', months: [7, 8, 9, 10] },
    { name: 'Matsutake', type: 'veg', months: [8, 9, 10] },
    { name: 'Pecan', type: 'veg', months: [9, 10, 11] },
    { name: 'Hazelnut', type: 'veg', months: [8, 9, 10] },
    { name: 'Chestnut', type: 'veg', months: [9, 10, 11] },
    { name: 'Walnut', type: 'veg', months: [8, 9, 10] },
    { name: 'Pistachio', type: 'veg', months: [8, 9] }
  ];

  const VERIFIED_PRODUCE_MAP = Object.fromEntries(
    VERIFIED_LOCAL_PRODUCE.map(p => [p.name.toLowerCase(), p])
  );

  const state = {
    view: 'home',       // 'home' | 'wizard' | 'final'
    wizardStep: 1,      // 1 | 2 | 3
    stateCode: '',
    subregionId: '',
    regionOverride: '',
    cityName: '',
    cityPin: null,
    ownerName: '',
    coverSubtitle: '',
    coverColor: '#435E35',
    factLines: [],
    selectedIds: [],
    includeIds: [],
    excludeIds: [],
    customItems: [],
    spinAngle: CURRENT_MONTH_IDX * 30,
    viewMode: '2d',
    splitMM: 56,
    filterType: 'all',
    searchQuery: '',
    printOpts: { cutlines: true, hatch: true, crosshairs: true },
    previewOpen: false,
    isTypingCity: false
  };

  let modalDraftDataUrl = '';
  let modalDraftMonths = [5, 6, 7];
  let spinAnimFrame = null;

  // --- DOM REFERENCES ---
  const el = {
    // Views
    viewHome: document.getElementById('view-home'),
    viewWizard: document.getElementById('view-wizard'),
    viewFinal: document.getElementById('view-final'),
    // Nav
    navBrandHome: document.getElementById('nav-brand-home'),
    navWhatBtn: document.getElementById('nav-what-btn'),
    navAboutBtn: document.getElementById('nav-about-btn'),
    navMakeBtn: document.getElementById('nav-make-btn'),
    btnStartWizard: document.getElementById('btn-start-wizard'),
    btnAboutStart: document.getElementById('btn-about-start'),
    // Wizard step controls
    stepPanes: [
      document.getElementById('wizard-step-1'),
      document.getElementById('wizard-step-2'),
      document.getElementById('wizard-step-3')
    ],
    stepCrumbs: document.querySelectorAll('[data-goto-step]'),
    btnStep1Home: document.getElementById('btn-step1-home'),
    btnStep1Next: document.getElementById('btn-step1-next'),
    btnStep2Back: document.getElementById('btn-step2-back'),
    btnStep2Next: document.getElementById('btn-step2-next'),
    btnStep3Back: document.getElementById('btn-step3-back'),
    btnSubmitVolvelle: document.getElementById('btn-submit-volvelle'),
    // Wizard live preview
    wizLayerStage: document.getElementById('wiz-layer-stage'),
    wizLayerBase: document.getElementById('wiz-layer-base'),
    wizLayerCover: document.getElementById('wiz-layer-cover'),
    // Form inputs
    stateSelect: document.getElementById('state-select'),
    subregionGroup: document.getElementById('subregion-group'),
    subregionPills: document.getElementById('subregion-pills'),
    cityInput: document.getElementById('city-input'),
    ownerNameInput: document.getElementById('owner-name-input'),
    stateCitiesList: document.getElementById('state-cities-list'),
    cityPinStatus: document.getElementById('city-pin-status'),
    produceSearch: document.getElementById('produce-search'),
    dropzoneOnWheel: document.getElementById('dropzone-on-wheel'),
    dropzoneOffWheel: document.getElementById('dropzone-off-wheel'),
    pileOnFruits: document.getElementById('pile-on-fruits'),
    pileOnVeggies: document.getElementById('pile-on-veggies'),
    pileOffWheel: document.getElementById('pile-off-wheel'),
    onWheelCount: document.getElementById('on-wheel-count'),
    offWheelCount: document.getElementById('off-wheel-count'),
    onFruitsCount: document.getElementById('on-fruits-count'),
    onVeggiesCount: document.getElementById('on-veggies-count'),
    customCountLabel: document.getElementById('custom-count-label'),
    btnOpenCustomModal: document.getElementById('btn-open-custom-modal'),
    coverSwatches: document.getElementById('cover-swatches'),
    coverFactInput: document.getElementById('cover-fact-input'),
    // Final reveal
    finalTitle: document.getElementById('final-title'),
    finalSummaryList: document.getElementById('final-summary-list'),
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
    btnReplaySpin: document.getElementById('btn-replay-spin'),
    optCutlines: document.getElementById('opt-cutlines'),
    optHatch: document.getElementById('opt-hatch'),
    optCrosshairs: document.getElementById('opt-crosshairs'),
    btnPrintPdf: document.getElementById('btn-print-pdf'),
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
    verifiedProduceList: document.getElementById('verified-produce-list'),
    customValidationMsg: document.getElementById('custom-validation-msg'),
    customTypeSelect: document.getElementById('custom-type-select'),
    customMonthsGrid: document.getElementById('custom-months-grid'),
    customFileInput: document.getElementById('custom-file-input'),
    customFileLabel: document.getElementById('custom-file-label'),
    nanoPromptPreview: document.getElementById('nano-prompt-preview'),
    btnCopyPrompt: document.getElementById('btn-copy-prompt'),
    geminiApiKey: document.getElementById('gemini-api-key'),
    btnGenerateNano: document.getElementById('btn-generate-nano'),
    nanoStatus: document.getElementById('nano-status'),
    // Assembly theater, ready toast & post-print modal
    assemblyTheater: document.getElementById('assembly-theater'),
    theaterStack: document.getElementById('theater-stack'),
    theaterBase: document.getElementById('theater-base'),
    theaterTop: document.getElementById('theater-top'),
    theaterPin: document.getElementById('theater-pin'),
    theaterCaption: document.getElementById('theater-caption'),
    readyToast: document.getElementById('ready-toast'),
    btnToastPrint: document.getElementById('btn-toast-print'),
    btnToastClose: document.getElementById('btn-toast-close'),
    postPrintModal: document.getElementById('post-print-modal'),
    btnClosePostPrint: document.getElementById('btn-close-postprint'),
    btnDonePostPrint: document.getElementById('btn-done-postprint'),
    statVolvellesMade: document.getElementById('stat-volvelles-made'),
    statStatesHit: document.getElementById('stat-states-hit'),
    miniUsMapHost: document.getElementById('mini-us-map-host')
  };

  function normAngle(deg) {
    return ((Math.round(deg) % 360) + 360) % 360;
  }

  function getActiveMonthIdx() {
    return Math.round(normAngle(state.spinAngle) / 30) % 12;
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

  // --- VIEW & STEP ROUTING ---
  function setView(viewName, stepNum) {
    state.view = viewName;
    if (typeof stepNum === 'number') state.wizardStep = stepNum;

    el.viewHome.classList.toggle('is-active', viewName === 'home');
    el.viewWizard.classList.toggle('is-active', viewName === 'wizard');
    el.viewFinal.classList.toggle('is-active', viewName === 'final');

    // Update top nav CTA text contextually
    el.navMakeBtn.textContent = viewName === 'final' ? 'Print 1:1 PDF →' : 'Make Your Own →';

    if (viewName !== 'final') {
      hideReadyToast();
      state.previewOpen = false;
      el.printPreviewWrapper.classList.remove('is-visible');
      el.btnToggleSheets.textContent = 'Preview 3 Print Sheets';
    }

    if (viewName === 'wizard') {
      renderWizardStep();
    } else if (viewName === 'final') {
      renderFinalView();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderWizardStep() {
    el.stepPanes.forEach((pane, idx) => {
      pane.classList.toggle('is-active', idx + 1 === state.wizardStep);
    });
    el.stepCrumbs.forEach(crumb => {
      const s = Number(crumb.dataset.gotoStep);
      crumb.classList.toggle('is-active', s === state.wizardStep);
      crumb.classList.toggle('is-done', s < state.wizardStep);
    });
    renderWizardLivePreview();
  }

  // --- LIVE STEP-BY-STEP VISUAL PREVIEW (BOTH LAYERS MOUNTED FOR SMOOTH TRANSITIONS) ---
  function renderWizardLivePreview() {
    const previewConfig = {
      ...state,
      coverSubtitle: (state.wizardStep === 1 && state.isTypingCity)
        ? (state.coverSubtitle || '') + '|'
        : state.coverSubtitle
    };

    if (el.wizLayerStage) {
      el.wizLayerStage.setAttribute('data-step', String(state.wizardStep));
    }
    if (el.wizLayerBase) {
      el.wizLayerBase.innerHTML = window.VolvelleEngine.renderLayerSVG({ ...state, spinAngle: 0 }, 'base', 'wiz-b', false);
    }
    if (el.wizLayerCover) {
      el.wizLayerCover.innerHTML = window.VolvelleEngine.renderLayerSVG(previewConfig, 'cover', 'wiz-c', false);
    }
  }

  // --- STEP 3 -> FINAL: CINEMATIC ISOMETRIC ASSEMBLY -> FLATTEN -> REVEAL ---
  let pendingPostPrint = false;

  function hideReadyToast() {
    if (el.readyToast) el.readyToast.classList.remove('is-visible');
  }

  function highlightPrintButton() {
    if (el.btnPrintPdf) {
      el.btnPrintPdf.classList.remove('btn-print-highlight');
      void el.btnPrintPdf.offsetWidth;
      el.btnPrintPdf.classList.add('btn-print-highlight');
    }
  }

  function openPostPrintModal() {
    if (!el.postPrintModal) return;
    el.postPrintModal.classList.add('is-open');
    el.postPrintModal.setAttribute('aria-hidden', 'false');
  }

  function closePostPrintModal() {
    if (!el.postPrintModal) return;
    el.postPrintModal.classList.remove('is-open');
    el.postPrintModal.setAttribute('aria-hidden', 'true');
  }

  function triggerPrintWithThanks() {
    hideReadyToast();
    el.printSheetsHost.innerHTML = window.VolvelleEngine.renderPrintDossierHTML(state, state.printOpts);
    pendingPostPrint = true;
    window.print();
  }

  function playAssemblyTransition() {
    hideReadyToast();
    const spinStart = CURRENT_MONTH_IDX * 30;
    el.theaterBase.innerHTML = window.VolvelleEngine.renderLayerSVG({ ...state, spinAngle: spinStart }, 'base', 'th-b', false);
    el.theaterTop.innerHTML = window.VolvelleEngine.renderLayerSVG(state, 'cover', 'th-c', false);

    // Reset all animation states
    el.theaterStack.classList.remove('is-flat');
    el.theaterBase.classList.remove('is-in');
    el.theaterTop.classList.remove('is-hovering', 'is-in');
    el.theaterPin.classList.remove('is-in');
    el.theaterCaption.style.opacity = '0';

    // Show full-screen clean white theater (clears Step 3 text)
    el.assemblyTheater.classList.add('is-active');
    el.assemblyTheater.setAttribute('aria-hidden', 'false');

    // Beat 1: Bottom harvest wheel rises into isometric view
    setTimeout(() => {
      el.theaterBase.classList.add('is-in');
    }, 100);

    // Beat 2a: Top cover plate appears floating high above in 3D isometric space
    setTimeout(() => {
      el.theaterTop.classList.add('is-hovering');
    }, 520);

    // Beat 2b: Top cover plate visibly drops straight down onto the base wheel
    setTimeout(() => {
      el.theaterTop.classList.remove('is-hovering');
      el.theaterTop.classList.add('is-in');
    }, 920);

    // Beat 3: Brushed brass pin drops straight down through center
    setTimeout(() => {
      el.theaterPin.classList.add('is-in');
    }, 1550);

    // Beat 4: Hold ~1 full second in assembled isometric stacked form, then flatten to 2D
    setTimeout(() => {
      el.theaterStack.classList.add('is-flat');
    }, 2600);

    // Beat 5: Hold briefly in completed 2D form, then spin the base wheel 2 full rotations right inside the clean theater!
    setTimeout(() => {
      el.theaterBase.animate([
        { transform: 'translateZ(0px) rotate(0deg)' },
        { transform: 'translateZ(0px) rotate(-720deg)' }
      ], {
        duration: 2100,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'none'
      });
    }, 3850);

    // Beat 6: After the spin finishes, reveal the Final Screen cleanly, fade text in, and pulse Print PDF!
    setTimeout(() => {
      state.spinAngle = CURRENT_MONTH_IDX * 30;
      el.viewFinal.classList.add('is-revealing');
      setView('final');
      el.assemblyTheater.classList.remove('is-active');
      el.assemblyTheater.setAttribute('aria-hidden', 'true');

      setTimeout(() => {
        el.viewFinal.classList.remove('is-revealing');
        setTimeout(() => {
          highlightPrintButton();
        }, 420);
      }, 140);
    }, 6150);
  }

  // --- CELEBRATION SPIN ANIMATION (2+ FULL ROTATIONS, THEN CALLBACK) ---
  function runCelebrationSpin(onComplete) {
    if (spinAnimFrame) cancelAnimationFrame(spinAnimFrame);

    state.viewMode = '2d';
    el.btnView2d.classList.add('is-active');
    el.btnView3d.classList.remove('is-active');
    el.wheel2dHost.style.display = 'flex';
    el.wheel3dHost.style.display = 'none';

    const targetAngle = CURRENT_MONTH_IDX * 30;
    const startAngle = targetAngle - 750; // 2+ joyful full rotations settling onto today's month!
    const duration = 2350;
    const startTime = performance.now();

    function easeOutBackSoft(t) {
      const c1 = 0.65;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    }

    function tick(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const eased = easeOutBackSoft(p);
      state.spinAngle = startAngle + (targetAngle - startAngle) * eased;
      renderFinalWheelOnly();
      if (p < 1) {
        spinAnimFrame = requestAnimationFrame(tick);
      } else {
        state.spinAngle = targetAngle;
        renderFinalWheelOnly();
        spinAnimFrame = null;
        if (typeof onComplete === 'function') onComplete();
      }
    }

    spinAnimFrame = requestAnimationFrame(tick);
  }

  function renderFinalWheelOnly() {
    const activeIdx = getActiveMonthIdx();
    const angle = normAngle(state.spinAngle);
    el.stageReadout.textContent = `${window.MONTH_NAMES[activeIdx]} · ${angle}°`;
    el.wheel2dHost.innerHTML = window.VolvelleEngine.renderComposite2DSVG(state, 'v2d');
    el.isoBaseHost.innerHTML = window.VolvelleEngine.renderLayerSVG(state, 'base', 'iso-b', false);
    el.isoTopHost.innerHTML = window.VolvelleEngine.renderLayerSVG(state, 'cover', 'iso-c', false);
    updateIsoTransform();

    el.monthStrip.querySelectorAll('.month-btn').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.dataset.m) === activeIdx);
    });
  }

  function renderFinalView() {
    const st = window.US_STATES_BY_CODE[state.stateCode] || window.US_STATES_BY_CODE.CA;
    const label = (state.coverSubtitle || st.name).trim();
    if (el.finalTitle) el.finalTitle.textContent = `In Season — ${label}`;

    const palette = window.COVER_PALETTES.find(p => p.hex === state.coverColor);
    const totalSelected = state.selectedIds.length;
    el.finalSummaryList.innerHTML = `
      <div class="final-summary-row"><span>State</span><span>${st.name} (${st.code})</span></div>
      <div class="final-summary-row"><span>Cover Label</span><span>${label.toUpperCase()}</span></div>
      <div class="final-summary-row"><span>Cardstock Color</span><span>${palette ? palette.name : state.coverColor}</span></div>
      <div class="final-summary-row"><span>Selected Produce</span><span>${totalSelected} fruits &amp; vegetables</span></div>
      <div class="final-summary-row"><span>Print Size</span><span>8.5&Prime; &times; 11&Prime; (3 pages, 1:1 scale)</span></div>
    `;

    renderFinalWheelOnly();
    el.printSheetsHost.innerHTML = window.VolvelleEngine.renderPrintDossierHTML(state, state.printOpts);
  }

  function updateIsoTransform() {
    const sep = state.splitMM * 0.85;
    el.isoBaseHost.style.transform = `translateY(${sep}px) rotateX(55deg) rotateZ(-16deg)`;
    el.isoTopHost.style.transform = `translateY(${-sep}px) rotateX(55deg) rotateZ(-16deg)`;
    el.isoSplitVal.textContent = `${state.splitMM} MM`;
  }

  // --- INITIALIZE STATIC CONTROLS ---
  function initControls() {
    el.stateSelect.innerHTML = `<option value="" selected disabled>Select your state...</option>` +
      window.US_STATES.map(s => `<option value="${s.code}">${s.name} (${s.code})</option>`).join('');
    el.stateSelect.value = '';
    if (el.cityInput) el.cityInput.value = '';

    el.coverSwatches.innerHTML = window.COVER_PALETTES.map(p => `
      <button type="button" class="swatch-btn ${p.hex === state.coverColor ? 'is-active' : ''}" data-color="${p.hex}" aria-label="${p.name}" title="${p.name}">
        <span class="swatch-dot" style="background:${p.hex}"></span>
      </button>
    `).join('');

    el.coverFactInput.value = '';
    syncStep1Availability();
    renderStateCitiesDatalist();

    el.monthStrip.innerHTML = window.MONTH_NAMES.map((m, i) =>
      `<button type="button" class="month-btn" data-m="${i}">${m.slice(0, 3)}</button>`
    ).join('');

    if (el.verifiedProduceList) {
      el.verifiedProduceList.innerHTML = VERIFIED_LOCAL_PRODUCE
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(p => `<option value="${p.name}"></option>`)
        .join('');
    }

    renderModalMonths();
  }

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

  function syncStep1Availability() {
    const hasState = Boolean(state.stateCode);
    if (el.btnStep1Next) el.btnStep1Next.disabled = !hasState;
    if (el.cityInput) {
      el.cityInput.disabled = !hasState;
      if (!hasState) el.cityInput.placeholder = 'Select a state first...';
    }
  }

  function renderStateCitiesDatalist() {
    const cities = (window.US_CITIES && window.US_CITIES[state.stateCode]) || [];
    if (el.stateCitiesList) {
      el.stateCitiesList.innerHTML = cities.map(([name]) => `<option value="${name}"></option>`).join('');
    }
    if (el.cityInput && cities.length) {
      const sample = cities.slice(0, 3).map(c => c[0]).join(', ');
      el.cityInput.placeholder = `e.g. ${sample}`;
    }
  }

  function updateCityInput(raw) {
    const val = String(raw || '').trim();
    state.cityName = val;
    const st = window.US_STATES_BY_CODE[state.stateCode] || window.US_STATES_BY_CODE.CA;
    const subs = window.STATE_SUBREGIONS && window.STATE_SUBREGIONS[state.stateCode];
    const activeSub = subs && subs.find(s => s.id === state.subregionId);
    const defaultLabel = (activeSub ? activeSub.subtitle : (st.subtitle || st.name)).toUpperCase();

    if (!val) {
      state.cityPin = null;
      state.coverSubtitle = defaultLabel;
      if (el.cityPinStatus) el.cityPinStatus.textContent = 'Adds a pinpoint dot to your state map on the cover.';
    } else {
      state.coverSubtitle = `${val.toUpperCase()}, ${st.code}`;
      const cities = (window.US_CITIES && window.US_CITIES[state.stateCode]) || [];
      const low = val.toLowerCase();
      const match = cities.find(([name]) => name.toLowerCase() === low || name.toLowerCase().startsWith(low));
      if (match) {
        state.cityPin = { name: match[0], lat: match[1], lon: match[2] };
        if (el.cityPinStatus) el.cityPinStatus.textContent = `Pinned ${match[0]} on your ${st.name} map ✓`;
      } else {
        state.cityPin = null;
        if (el.cityPinStatus) el.cityPinStatus.textContent = `Showing "${val.toUpperCase()}, ${st.code}" on your cover.`;
      }
    }
    renderWizardLivePreview();
  }

  function selectSubregion(subId) {
    const subs = window.STATE_SUBREGIONS && window.STATE_SUBREGIONS[state.stateCode];
    const sub = subs && subs.find(s => s.id === subId);
    if (!sub) return;
    state.subregionId = sub.id;
    state.regionOverride = sub.region;
    state.selectedIds = window.VolvelleEngine.getStarterBasket(state.stateCode, sub.region);
    if (!state.cityName) state.coverSubtitle = sub.subtitle;
    state.factLines = [...sub.fact];
    el.coverFactInput.value = state.factLines.join('\n');
    renderSubregions();
    renderProduceUI();
    renderWizardLivePreview();
  }

  function selectUSState(code) {
    const st = window.US_STATES_BY_CODE[code];
    if (!st) return;
    state.stateCode = code;
    state.cityName = '';
    state.cityPin = null;
    if (el.cityInput) el.cityInput.value = '';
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
    state.selectedIds = window.VolvelleEngine.getStarterBasket(code, state.regionOverride);
    el.stateSelect.value = code;
    el.coverFactInput.value = state.factLines.join('\n');
    syncStep1Availability();
    renderStateCitiesDatalist();
    renderSubregions();
    renderProduceUI();
    renderWizardLivePreview();
  }

  // --- TWO-ZONE FARMERS' MARKET BASKET UI (STARTS WITH 8 FRUITS + 8 VEGGIES) ---
  // --- EASTER EGGS: BOTANICAL PRODUCE SHOWER + VOLVELLES MADE / 50-STATE COUNTER ---
  const STATS_KEY = 'in_season_volvelle_stats_v1';

  function loadStats() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STATS_KEY) || '{}');
      return {
        count: Number(parsed.count) || 0,
        states: Array.isArray(parsed.states) ? parsed.states : []
      };
    } catch (_) {
      return { count: 0, states: [] };
    }
  }

  function renderCommunityStats() {
    const stats = loadStats();
    const reachedSet = new Set(stats.states || []);
    const unique50 = stats.states.filter(c => c && c !== 'DC').length;
    if (el.statVolvellesMade) el.statVolvellesMade.textContent = String(stats.count);
    if (el.statStatesHit) {
      el.statStatesHit.textContent = unique50 >= 50 ? '50 / 50 (All 50!)' : `${unique50} / 50`;
    }
    if (el.miniUsMapHost && window.US_MINI_MAP) {
      const paths = Object.entries(window.US_MINI_MAP).map(([code, d]) => {
        const st = window.US_STATES_BY_CODE[code];
        const name = st ? st.name : code;
        const reached = reachedSet.has(code);
        return `<path class="mini-us-state ${reached ? 'is-reached' : ''}" d="${d}"><title>${name}${reached ? ' (Reached!)' : ''}</title></path>`;
      }).join('');
      el.miniUsMapHost.innerHTML = `<svg viewBox="0 0 480 280" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
    }
  }

  function recordVolvelleMade(stateCode) {
    const stats = loadStats();
    stats.count += 1;
    if (stateCode && !stats.states.includes(stateCode)) stats.states.push(stateCode);
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (_) {}
    renderCommunityStats();
  }

  function launchProduceShower(items, count = 42) {
    const valid = (items || []).filter(it => it && (it.dataUrl || it.file));
    if (!valid.length) return;
    let layer = document.getElementById('produce-confetti-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'produce-confetti-layer';
      Object.assign(layer.style, {
        position: 'fixed',
        inset: '0',
        zIndex: '9999',
        pointerEvents: 'none',
        overflow: 'hidden'
      });
      document.body.appendChild(layer);
    }

    for (let i = 0; i < count; i++) {
      const item = valid[i % valid.length];
      const img = document.createElement('img');
      img.src = item.dataUrl || item.file;
      const size = 44 + Math.round(Math.random() * 30);
      const startX = 2 + Math.random() * 94;
      const drift = Math.round((Math.random() - 0.5) * 180);
      const rot = Math.round((Math.random() - 0.5) * 540);
      const dur = 1600 + Math.round(Math.random() * 1100);
      const delay = Math.round(Math.random() * 650);

      Object.assign(img.style, {
        position: 'absolute',
        top: '-80px',
        left: `${startX}vw`,
        width: `${size}px`,
        height: `${size}px`,
        objectFit: 'contain',
        willChange: 'transform, opacity'
      });
      layer.appendChild(img);

      img.animate([
        { transform: 'translate3d(0, 0, 0) rotate(0deg) scale(0.75)', opacity: 0 },
        { transform: `translate3d(${Math.round(drift * 0.15)}px, 12vh, 0) rotate(${Math.round(rot * 0.15)}deg) scale(1)`, opacity: 1, offset: 0.12 },
        { transform: `translate3d(${Math.round(drift * 0.85)}px, 92vh, 0) rotate(${Math.round(rot * 0.85)}deg) scale(1.05)`, opacity: 1, offset: 0.88 },
        { transform: `translate3d(${drift}px, 112vh, 0) rotate(${rot}deg) scale(0.95)`, opacity: 0 }
      ], {
        duration: dur,
        delay,
        easing: 'cubic-bezier(0.22, 0.65, 0.36, 1)',
        fill: 'forwards'
      });

      setTimeout(() => img.remove(), dur + delay + 150);
    }
  }

  function moveItemToWheel(id) {
    const wasSearching = state.searchQuery.trim().length > 0;
    if (!state.selectedIds.includes(id)) state.selectedIds.push(id);
    if (wasSearching) {
      const allItems = [...state.customItems, ...window.PRODUCE_CATALOG];
      const found = allItems.find(i => i.id === id);
      if (found) launchProduceShower([found], 42);
    }
    renderProduceUI();
    renderWizardLivePreview();
  }

  function removeItemFromWheel(id) {
    state.selectedIds = state.selectedIds.filter(x => x !== id);
    renderProduceUI();
    renderWizardLivePreview();
  }

  function renderPillMarkup(item, isOnWheel) {
    const src = item.dataUrl || item.file;
    const thumb = src
      ? `<img src="${src}" alt="" loading="lazy" />`
      : `<span class="pill-badge-mini">${item.name.slice(0, 2).toUpperCase()}</span>`;
    const actionIcon = isOnWheel ? '&times;' : '+';
    const actionAttr = isOnWheel ? `data-remove-wheel="${item.id}"` : `data-add-wheel="${item.id}"`;
    const title = isOnWheel ? 'Click or drag down to remove from your wheel' : 'Click or drag up to add to your wheel';
    return `<button type="button" class="produce-pill" draggable="true" data-drag-id="${item.id}" data-drag-from="${isOnWheel ? 'on' : 'off'}" ${actionAttr} title="${title}">${thumb}<span>${item.name}</span><span class="pill-action-icon">${actionIcon}</span></button>`;
  }

  function renderProduceUI() {
    const allItems = [...state.customItems, ...window.PRODUCE_CATALOG];
    const selSet = new Set(state.selectedIds);

    const onFruits = allItems.filter(i => selSet.has(i.id) && i.type === 'fruit').sort((a, b) => a.name.localeCompare(b.name));
    const onVeggies = allItems.filter(i => selSet.has(i.id) && i.type !== 'fruit').sort((a, b) => a.name.localeCompare(b.name));

    el.onWheelCount.textContent = `${onFruits.length + onVeggies.length} ON WHEEL`;
    el.onFruitsCount.textContent = String(onFruits.length);
    el.onVeggiesCount.textContent = String(onVeggies.length);

    const fruitPlaceholder = `<span class="empty-slot-pill">+ add fruit</span>`;
    const vegPlaceholder = `<span class="empty-slot-pill">+ add veg</span>`;

    el.pileOnFruits.innerHTML = onFruits.map(i => renderPillMarkup(i, true)).join('') + fruitPlaceholder;
    el.pileOnVeggies.innerHTML = onVeggies.map(i => renderPillMarkup(i, true)).join('') + vegPlaceholder;

    // Everything NOT currently in selectedIds
    const q = state.searchQuery.trim().toLowerCase();
    const offItems = allItems
      .filter(i => !selSet.has(i.id))
      .filter(i => state.filterType === 'all' || i.type === state.filterType)
      .filter(i => !q || i.name.toLowerCase().includes(q))
      .sort((a, b) => a.name.localeCompare(b.name));

    el.offWheelCount.textContent = `${allItems.length - selSet.size} AVAILABLE`;

    if (!offItems.length) {
      el.pileOffWheel.innerHTML = `<div style="padding:10px;color:#6B6B68;font-size:12px;">No matching items in tray. Try <strong>+ Custom Item</strong> below.</div>`;
    } else {
      el.pileOffWheel.innerHTML = offItems.map(i => renderPillMarkup(i, false)).join('');
    }

    el.customCountLabel.textContent = `${state.customItems.length}/${MAX_CUSTOM_ITEMS}`;
    el.btnOpenCustomModal.disabled = state.customItems.length >= MAX_CUSTOM_ITEMS;
    el.btnOpenCustomModal.textContent = state.customItems.length >= MAX_CUSTOM_ITEMS ? 'Limit Reached (3/3)' : '+ Custom Item';
  }

  // --- POINTER DRAG TO SPIN (FINAL VIEW + FAST-SPIN EASTER EGG) ---
  function setupWheelDrag() {
    let dragging = false;
    let lastPointerAngle = 0;
    let cumulativeDrag = 0;
    let showerTriggered = false;

    function getPointerAngle(evt) {
      const rect = el.wheel2dHost.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return Math.atan2(evt.clientY - cy, evt.clientX - cx) * (180 / Math.PI);
    }

    el.wheel2dHost.addEventListener('pointerdown', evt => {
      if (spinAnimFrame) { cancelAnimationFrame(spinAnimFrame); spinAnimFrame = null; }
      dragging = true;
      lastPointerAngle = getPointerAngle(evt);
      cumulativeDrag = 0;
      showerTriggered = false;
      el.wheel2dHost.setPointerCapture(evt.pointerId);
    });

    el.wheel2dHost.addEventListener('pointermove', evt => {
      if (!dragging) return;
      const cur = getPointerAngle(evt);
      let step = cur - lastPointerAngle;
      if (step > 180) step -= 360;
      if (step < -180) step += 360;
      lastPointerAngle = cur;
      state.spinAngle -= step;
      cumulativeDrag += Math.abs(step);

      // Easter Egg: spin it really fast (1.5+ full rotations in one drag) -> big fruit confetti shower!
      if (cumulativeDrag >= 540 && !showerTriggered) {
        showerTriggered = true;
        const allItems = [...state.customItems, ...window.PRODUCE_CATALOG];
        const selItems = allItems.filter(i => state.selectedIds.includes(i.id));
        launchProduceShower(selItems.length ? selItems : allItems.slice(0, 14), 48);
      }

      renderFinalWheelOnly();
    });

    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      state.spinAngle = Math.round(state.spinAngle / 30) * 30;
      renderFinalWheelOnly();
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

  function validateCustomProduce(raw) {
    const cleaned = String(raw || '').trim();
    if (!cleaned) return { ok: false, msg: 'Choose a verified fruit, vegetable, herb, mushroom, or nut from the list.' };
    const low = cleaned.toLowerCase();
    // Check if already in the 115 bundled illustrations
    const existing = window.PRODUCE_CATALOG.find(p => p.name.toLowerCase() === low);
    if (existing) {
      return { ok: false, msg: `"${existing.name}" is already in our 115-illustration library — search for it in Step 02!` };
    }
    const verified = VERIFIED_PRODUCE_MAP[low];
    if (!verified) {
      return { ok: false, msg: 'To keep wheels food-safe and on-theme, please pick a verified regional produce item from the suggestions.' };
    }
    return { ok: true, item: verified };
  }

  function updateNanoPrompt() {
    const check = validateCustomProduce(el.customNameInput.value);
    const nm = check.ok ? check.item.name : '[produce]';
    if (el.customValidationMsg) {
      el.customValidationMsg.textContent = el.customNameInput.value.trim() && !check.ok ? check.msg : '';
    }
    if (check.ok) {
      el.customTypeSelect.value = check.item.type;
      modalDraftMonths = [...check.item.months];
      renderModalMonths();
    }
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
    if (el.customValidationMsg) el.customValidationMsg.textContent = '';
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
    const check = validateCustomProduce(el.customNameInput.value);
    if (!check.ok) {
      el.nanoStatus.textContent = check.msg;
      if (el.customValidationMsg) el.customValidationMsg.textContent = check.msg;
      return;
    }
    const name = check.item.name;
    if (!name) { el.nanoStatus.textContent = 'Enter a produce name first.'; return; }
    if (!apiKey) { el.nanoStatus.textContent = 'Paste a Gemini API key above, or copy the prompt and upload a PNG.'; return; }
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
      if (!imgPart) throw new Error(json?.error?.message || 'No image returned.');
      modalDraftDataUrl = `data:${imgPart.inlineData.mimeType || 'image/png'};base64,${imgPart.inlineData.data}`;
      el.customFileLabel.textContent = `Generated sprite ready for "${name}" ✓`;
      el.nanoStatus.textContent = 'Illustration generated! Click "Add to Wheel" below.';
    } catch (err) {
      el.nanoStatus.textContent = `Could not generate: ${err.message}`;
    } finally {
      el.btnGenerateNano.disabled = false;
    }
  }

  // --- EVENT BINDINGS ---
  function bindEvents() {
    // Top navigation
    el.navBrandHome.addEventListener('click', () => setView('home'));
    el.navWhatBtn.addEventListener('click', () => {
      setView('home');
      setTimeout(() => document.getElementById('what-is-a-volvelle').scrollIntoView({ behavior: 'smooth' }), 60);
    });
    el.navAboutBtn.addEventListener('click', () => {
      setView('home');
      setTimeout(() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' }), 60);
    });
    el.navMakeBtn.addEventListener('click', () => {
      if (state.view === 'final') {
        triggerPrintWithThanks();
      } else {
        setView('wizard', 1);
      }
    });

    el.btnStartWizard.addEventListener('click', () => setView('wizard', 1));
    el.btnAboutStart.addEventListener('click', () => setView('wizard', 1));

    // Wizard navigation & breadcrumbs
    el.stepCrumbs.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetStep = Number(btn.dataset.gotoStep);
        if (targetStep > 1 && !state.stateCode) {
          el.stateSelect.focus();
          return;
        }
        setView('wizard', targetStep);
      });
    });
    el.btnStep1Home.addEventListener('click', () => setView('home'));
    el.btnStep1Next.addEventListener('click', () => setView('wizard', 2));
    el.btnStep2Back.addEventListener('click', () => setView('wizard', 1));
    el.btnStep2Next.addEventListener('click', () => setView('wizard', 3));
    el.btnStep3Back.addEventListener('click', () => setView('wizard', 2));

    // SUBMIT ON STEP 3 -> RECORD COUNTER + CINEMATIC ISOMETRIC ASSEMBLY -> FLATTEN -> SPIN!
    el.btnSubmitVolvelle.addEventListener('click', () => {
      recordVolvelleMade(state.stateCode);
      playAssemblyTransition();
    });

    // Edit links from Final View back into any questionnaire step
    document.querySelectorAll('[data-edit-step]').forEach(btn => {
      btn.addEventListener('click', () => setView('wizard', Number(btn.dataset.editStep)));
    });

    // Step 1 controls
    el.stateSelect.addEventListener('change', e => selectUSState(e.target.value));
    el.subregionPills.addEventListener('click', e => {
      const btn = e.target.closest('[data-subregion]');
      if (btn) selectSubregion(btn.dataset.subregion);
    });

    el.cityInput.addEventListener('focus', () => {
      state.isTypingCity = true;
      renderWizardLivePreview();
    });
    el.cityInput.addEventListener('blur', () => {
      state.isTypingCity = false;
      renderWizardLivePreview();
    });
    el.cityInput.addEventListener('input', e => {
      updateCityInput(e.target.value);
    });
    if (el.ownerNameInput) {
      el.ownerNameInput.addEventListener('input', e => {
        state.ownerName = e.target.value;
        renderWizardLivePreview();
      });
    }

    // Step 2 controls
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

    // Two-Zone Basket: 1-Click Move + HTML5 Drag-and-Drop
    el.dropzoneOnWheel.addEventListener('click', e => {
      const btn = e.target.closest('[data-remove-wheel]');
      if (btn) removeItemFromWheel(btn.dataset.removeWheel);
    });

    el.dropzoneOffWheel.addEventListener('click', e => {
      const btn = e.target.closest('[data-add-wheel]');
      if (btn) moveItemToWheel(btn.dataset.addWheel);
    });

    const handleDragStart = e => {
      const pill = e.target.closest('[data-drag-id]');
      if (!pill) return;
      e.dataTransfer.setData('text/plain', JSON.stringify({
        id: pill.dataset.dragId,
        from: pill.dataset.dragFrom
      }));
      e.dataTransfer.effectAllowed = 'move';
    };

    el.dropzoneOnWheel.addEventListener('dragstart', handleDragStart);
    el.dropzoneOffWheel.addEventListener('dragstart', handleDragStart);

    [
      { zone: el.dropzoneOnWheel, target: 'on' },
      { zone: el.dropzoneOffWheel, target: 'off' }
    ].forEach(({ zone, target }) => {
      zone.addEventListener('dragover', e => {
        e.preventDefault();
        zone.classList.add('is-drag-over');
      });
      zone.addEventListener('dragleave', e => {
        if (!zone.contains(e.relatedTarget)) zone.classList.remove('is-drag-over');
      });
      zone.addEventListener('drop', e => {
        e.preventDefault();
        zone.classList.remove('is-drag-over');
        try {
          const payload = JSON.parse(e.dataTransfer.getData('text/plain') || '{}');
          if (!payload.id) return;
          if (target === 'on' && payload.from === 'off') moveItemToWheel(payload.id);
          if (target === 'off' && payload.from === 'on') removeItemFromWheel(payload.id);
        } catch (_) {}
      });
    });

    // Step 3 controls
    el.coverSwatches.addEventListener('click', e => {
      const btn = e.target.closest('[data-color]');
      if (!btn) return;
      state.coverColor = btn.dataset.color;
      el.coverSwatches.querySelectorAll('.swatch-btn').forEach(b => b.classList.toggle('is-active', b === btn));
      renderWizardLivePreview();
    });
    el.coverFactInput.addEventListener('input', e => {
      state.factLines = splitFactText(e.target.value);
      renderWizardLivePreview();
    });

    // Final view controls
    el.monthStrip.addEventListener('click', e => {
      const btn = e.target.closest('[data-m]');
      if (!btn) return;
      if (spinAnimFrame) { cancelAnimationFrame(spinAnimFrame); spinAnimFrame = null; }
      state.spinAngle = Number(btn.dataset.m) * 30;
      renderFinalWheelOnly();
    });

    el.btnReplaySpin.addEventListener('click', runCelebrationSpin);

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

    const syncPrintOpts = () => {
      if (el.optCutlines) state.printOpts.cutlines = el.optCutlines.checked;
      if (el.optHatch) state.printOpts.hatch = el.optHatch.checked;
      if (el.optCrosshairs) state.printOpts.crosshairs = el.optCrosshairs.checked;
      el.printSheetsHost.innerHTML = window.VolvelleEngine.renderPrintDossierHTML(state, state.printOpts);
    };
    if (el.optCutlines) el.optCutlines.addEventListener('change', syncPrintOpts);
    if (el.optHatch) el.optHatch.addEventListener('change', syncPrintOpts);
    if (el.optCrosshairs) el.optCrosshairs.addEventListener('change', syncPrintOpts);

    el.btnPrintPdf.addEventListener('click', triggerPrintWithThanks);
    el.btnPreviewPrint.addEventListener('click', triggerPrintWithThanks);
    if (el.btnToastPrint) el.btnToastPrint.addEventListener('click', triggerPrintWithThanks);
    if (el.btnToastClose) el.btnToastClose.addEventListener('click', hideReadyToast);

    // Post-print Thank You + Buy Me a Coffee modal
    window.addEventListener('afterprint', () => {
      if (pendingPostPrint) {
        pendingPostPrint = false;
        setTimeout(openPostPrintModal, 250);
      }
    });
    if (el.btnClosePostPrint) el.btnClosePostPrint.addEventListener('click', closePostPrintModal);
    if (el.btnDonePostPrint) el.btnDonePostPrint.addEventListener('click', closePostPrintModal);
    if (el.postPrintModal) {
      el.postPrintModal.addEventListener('click', e => {
        if (e.target === el.postPrintModal) closePostPrintModal();
      });
    }

    el.btnToggleSheets.addEventListener('click', () => {
      state.previewOpen = !state.previewOpen;
      el.printPreviewWrapper.classList.toggle('is-visible', state.previewOpen);
      el.btnToggleSheets.textContent = state.previewOpen ? 'Hide Print Sheets' : 'Preview 3 Print Sheets';
      if (state.previewOpen) el.printPreviewWrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    el.btnClosePreview.addEventListener('click', () => {
      state.previewOpen = false;
      el.printPreviewWrapper.classList.remove('is-visible');
      el.btnToggleSheets.textContent = 'Preview 3 Print Sheets';
    });

    // Modal
    el.btnOpenCustomModal.addEventListener('click', openCustomModal);
    el.btnCloseModal.addEventListener('click', closeCustomModal);
    el.btnCancelModal.addEventListener('click', closeCustomModal);
    el.customModal.addEventListener('click', e => { if (e.target === el.customModal) closeCustomModal(); });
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
    el.btnGenerateNano.addEventListener('click', generateWithGemini);
    el.btnSaveCustom.addEventListener('click', () => {
      const check = validateCustomProduce(el.customNameInput.value);
      if (!check.ok) {
        if (el.customValidationMsg) el.customValidationMsg.textContent = check.msg;
        el.customNameInput.focus();
        return;
      }
      const id = `custom_${Date.now()}`;
      state.customItems.push({
        id, name: check.item.name,
        type: el.customTypeSelect.value,
        dataUrl: modalDraftDataUrl,
        months: [...modalDraftMonths].sort((a, b) => a - b),
        isCustom: true
      });
      state.selectedIds.push(id);
      closeCustomModal();
      renderProduceUI();
      renderWizardLivePreview();
    });
  }

  // --- BOOT ---
  initControls();
  renderCommunityStats();
  renderSubregions();
  setupWheelDrag();
  bindEvents();
  renderProduceUI();
  el.printSheetsHost.innerHTML = window.VolvelleEngine.renderPrintDossierHTML(state, state.printOpts);
})();
