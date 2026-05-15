/**
 * FORMPEAK — Product Configurator
 * Uses Fabric.js for canvas manipulation
 */
const Configurator = (() => {

  /* ==========================================
     GARMENT SVG TEMPLATES
     ========================================== */
  const GARMENTS = {

    football_shirt: {
      label: 'Fußball Trikot',
      regions: ['body','collar','sleeves','shorts'],
      defaultColors: { body:'#1a3a6e', collar:'#c8ff00', sleeves:'#1a3a6e', shorts:'#1a3a6e' },
      views: {
        front: (c) => `<svg viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter>
          </defs>
          <!-- Body -->
          <path d="M80 70 L40 120 L60 140 L80 115 L80 320 L260 320 L260 115 L280 140 L300 120 L260 70 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Collar -->
          <path d="M140 70 Q170 50 200 70 L200 90 Q170 75 140 90 Z" fill="${c.collar}"/>
          <!-- Left sleeve -->
          <path d="M80 70 L40 120 L60 140 L80 115 L80 90 Z" fill="${c.sleeves}"/>
          <!-- Right sleeve -->
          <path d="M260 70 L300 120 L280 140 L260 115 L260 90 Z" fill="${c.sleeves}"/>
          <!-- Collar outline -->
          <path d="M140 70 Q170 50 200 70 L200 90 Q170 75 140 90 Z" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <!-- Design area hint -->
          <rect x="130" y="130" width="80" height="100" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        back: (c) => `<svg viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M80 70 L40 120 L60 140 L80 115 L80 320 L260 320 L260 115 L280 140 L300 120 L260 70 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M140 70 L200 70 L200 85 Q170 72 140 85 Z" fill="${c.collar}"/>
          <path d="M80 70 L40 120 L60 140 L80 115 L80 90 Z" fill="${c.sleeves}"/>
          <path d="M260 70 L300 120 L280 140 L260 115 L260 90 Z" fill="${c.sleeves}"/>
          <!-- Name area -->
          <rect x="120" y="110" width="100" height="20" rx="3" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="4"/>
          <!-- Number area -->
          <rect x="140" y="160" width="60" height="80" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        side: (c) => `<svg viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M60 70 L30 120 L50 140 L60 120 L60 320 L160 320 L160 70 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M60 70 L30 120 L50 140 L60 120 L60 90 Z" fill="${c.sleeves}"/>
        </svg>`
      }
    },

    basketball_jersey: {
      label: 'Basketball Jersey',
      regions: ['body','side_panels','collar'],
      defaultColors: { body:'#c8321e', side_panels:'#000000', collar:'#c8321e' },
      views: {
        front: (c) => `<svg viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <!-- Body -->
          <path d="M90 60 L70 100 L70 320 L270 320 L270 100 L250 60 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Side panels -->
          <path d="M70 100 L90 60 L110 60 L90 100 Z" fill="${c.side_panels}"/>
          <path d="M270 100 L250 60 L230 60 L250 100 Z" fill="${c.side_panels}"/>
          <path d="M70 200 L90 320 L70 320 Z" fill="${c.side_panels}" opacity="0.6"/>
          <path d="M270 200 L250 320 L270 320 Z" fill="${c.side_panels}" opacity="0.6"/>
          <!-- Collar scoop -->
          <path d="M130 60 Q170 90 210 60" fill="none" stroke="${c.collar}" stroke-width="6" stroke-linecap="round"/>
          <!-- Armholes -->
          <path d="M90 60 Q70 80 70 100" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="2"/>
          <path d="M250 60 Q270 80 270 100" fill="none" stroke="rgba(0,0,0,0.3)" stroke-width="2"/>
          <!-- Design area -->
          <rect x="130" y="130" width="80" height="80" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        back: (c) => `<svg viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M90 60 L70 100 L70 320 L270 320 L270 100 L250 60 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M70 100 L90 60 L110 60 L90 100 Z" fill="${c.side_panels}"/>
          <path d="M270 100 L250 60 L230 60 L250 100 Z" fill="${c.side_panels}"/>
          <path d="M140 60 Q170 75 200 60" fill="none" stroke="${c.collar}" stroke-width="5" stroke-linecap="round"/>
          <rect x="120" y="100" width="100" height="18" rx="3" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="4"/>
          <rect x="140" y="150" width="60" height="80" rx="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        side: (c) => `<svg viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M60 60 L40 100 L40 320 L160 320 L160 60 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M40 100 L60 60 L80 60 L60 100 Z" fill="${c.side_panels}"/>
        </svg>`
      }
    },

    tshirt: {
      label: 'T-Shirt',
      regions: ['body','collar','sleeves'],
      defaultColors: { body:'#2a2a2a', collar:'#2a2a2a', sleeves:'#2a2a2a' },
      views: {
        front: (c) => `<svg viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <!-- Body -->
          <path d="M90 75 L50 110 L50 140 L80 125 L80 320 L260 320 L260 125 L290 140 L290 110 L250 75 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Collar -->
          <path d="M140 75 Q170 55 200 75" fill="none" stroke="${c.collar}" stroke-width="8" stroke-linecap="round"/>
          <!-- Left sleeve -->
          <path d="M90 75 L50 110 L50 140 L80 125 L80 100 Z" fill="${c.sleeves}"/>
          <!-- Right sleeve -->
          <path d="M250 75 L290 110 L290 140 L260 125 L260 100 Z" fill="${c.sleeves}"/>
          <!-- Seams -->
          <line x1="80" y1="75" x2="80" y2="320" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
          <line x1="260" y1="75" x2="260" y2="320" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
          <!-- Design area -->
          <rect x="125" y="130" width="90" height="110" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        back: (c) => `<svg viewBox="0 0 340 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M90 75 L50 110 L50 140 L80 125 L80 320 L260 320 L260 125 L290 140 L290 110 L250 75 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M140 75 L200 75" stroke="${c.collar}" stroke-width="7" stroke-linecap="round" fill="none"/>
          <path d="M90 75 L50 110 L50 140 L80 125 L80 100 Z" fill="${c.sleeves}"/>
          <path d="M250 75 L290 110 L290 140 L260 125 L260 100 Z" fill="${c.sleeves}"/>
          <line x1="80" y1="75" x2="80" y2="320" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
          <line x1="260" y1="75" x2="260" y2="320" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
          <rect x="115" y="130" width="110" height="130" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        side: (c) => `<svg viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M70 75 L40 110 L40 140 L65 125 L65 320 L155 320 L155 75 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M70 75 L40 110 L40 140 L65 125 L65 100 Z" fill="${c.sleeves}"/>
        </svg>`
      }
    },

    hoodie: {
      label: 'Hoodie / Pullover',
      regions: ['body','hood','sleeves','pocket'],
      defaultColors: { body:'#1a1a1a', hood:'#222222', sleeves:'#1a1a1a', pocket:'#222222' },
      views: {
        front: (c) => `<svg viewBox="0 0 340 420" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <!-- Body -->
          <path d="M80 110 L40 150 L50 175 L80 155 L80 360 L260 360 L260 155 L290 175 L300 150 L260 110 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Hood -->
          <path d="M130 50 Q100 50 90 80 L80 110 L130 110 Q130 70 170 68 Q210 70 210 110 L260 110 L250 80 Q240 50 210 50 Z" fill="${c.hood}"/>
          <!-- Hood opening -->
          <path d="M130 110 Q130 70 170 68 Q210 70 210 110" fill="${c.body}" stroke="${c.hood}" stroke-width="2"/>
          <!-- Left sleeve -->
          <path d="M80 110 L40 150 L50 175 L80 155 L80 130 Z" fill="${c.sleeves}"/>
          <!-- Right sleeve -->
          <path d="M260 110 L300 150 L290 175 L260 155 L260 130 Z" fill="${c.sleeves}"/>
          <!-- Pocket -->
          <path d="M130 250 Q170 248 210 250 L218 310 Q170 318 122 310 Z" fill="${c.pocket}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
          <!-- Drawstrings -->
          <line x1="152" y1="110" x2="148" y2="200" stroke="rgba(255,255,255,0.15)" stroke-width="2" stroke-dasharray="3 2"/>
          <line x1="188" y1="110" x2="192" y2="200" stroke="rgba(255,255,255,0.15)" stroke-width="2" stroke-dasharray="3 2"/>
          <!-- Design area -->
          <rect x="120" y="160" width="100" height="70" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        back: (c) => `<svg viewBox="0 0 340 420" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M80 110 L40 150 L50 175 L80 155 L80 360 L260 360 L260 155 L290 175 L300 150 L260 110 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Hood back -->
          <path d="M130 50 Q100 50 90 80 L80 110 L260 110 L250 80 Q240 50 210 50 Q170 40 130 50 Z" fill="${c.hood}"/>
          <path d="M80 110 L40 150 L50 175 L80 155 L80 130 Z" fill="${c.sleeves}"/>
          <path d="M260 110 L300 150 L290 175 L260 155 L260 130 Z" fill="${c.sleeves}"/>
          <!-- Large back design area -->
          <rect x="115" y="150" width="110" height="140" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        side: (c) => `<svg viewBox="0 0 200 420" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M65 110 L35 150 L45 175 L65 155 L65 360 L160 360 L160 110 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M65 110 Q60 60 80 40 Q100 30 115 50 L125 110 Z" fill="${c.hood}"/>
          <path d="M65 110 L35 150 L45 175 L65 155 L65 130 Z" fill="${c.sleeves}"/>
        </svg>`
      }
    },

    football_shorts: {
      label: 'Fußball Shorts',
      regions: ['body','waistband','stripes'],
      defaultColors: { body:'#1a3a6e', waistband:'#c8ff00', stripes:'#c8ff00' },
      views: {
        front: (c) => `<svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <!-- Left leg -->
          <path d="M70 50 L80 220 L160 220 L170 50 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Right leg -->
          <path d="M170 50 L180 220 L260 220 L270 50 Z" fill="${c.body}" filter="url(#sh)"/>
          <!-- Waistband -->
          <rect x="70" y="40" width="200" height="24" rx="4" fill="${c.waistband}"/>
          <!-- Inseam split -->
          <line x1="165" y1="70" x2="165" y2="220" stroke="rgba(0,0,0,0.15)" stroke-width="2"/>
          <!-- Side stripes -->
          <rect x="70" y="64" width="12" height="156" rx="3" fill="${c.stripes}" opacity="0.8"/>
          <rect x="258" y="64" width="12" height="156" rx="3" fill="${c.stripes}" opacity="0.8"/>
          <!-- Design area -->
          <rect x="110" y="80" width="50" height="60" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        back: (c) => `<svg viewBox="0 0 340 280" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M70 50 L80 220 L160 220 L170 50 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M170 50 L180 220 L260 220 L270 50 Z" fill="${c.body}" filter="url(#sh)"/>
          <rect x="70" y="40" width="200" height="24" rx="4" fill="${c.waistband}"/>
          <line x1="165" y1="70" x2="165" y2="220" stroke="rgba(0,0,0,0.15)" stroke-width="2"/>
          <rect x="70" y="64" width="12" height="156" rx="3" fill="${c.stripes}" opacity="0.8"/>
          <rect x="258" y="64" width="12" height="156" rx="3" fill="${c.stripes}" opacity="0.8"/>
        </svg>`,

        side: (c) => `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M60 50 L70 220 L160 220 L160 50 Z" fill="${c.body}" filter="url(#sh)"/>
          <rect x="60" y="40" width="100" height="22" rx="4" fill="${c.waistband}"/>
          <rect x="148" y="62" width="12" height="158" rx="3" fill="${c.stripes}" opacity="0.8"/>
        </svg>`
      }
    },

    basketball_shorts: {
      label: 'Basketball Shorts',
      regions: ['body','waistband','side_stripes'],
      defaultColors: { body:'#c8321e', waistband:'#111', side_stripes:'#111' },
      views: {
        front: (c) => `<svg viewBox="0 0 340 320" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M60 55 L70 270 L165 270 L170 55 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M170 55 L175 270 L270 270 L280 55 Z" fill="${c.body}" filter="url(#sh)"/>
          <rect x="60" y="40" width="220" height="26" rx="5" fill="${c.waistband}"/>
          <rect x="60" y="66" width="14" height="204" rx="4" fill="${c.side_stripes}"/>
          <rect x="266" y="66" width="14" height="204" rx="4" fill="${c.side_stripes}"/>
          <line x1="170" y1="75" x2="170" y2="270" stroke="rgba(0,0,0,0.12)" stroke-width="2"/>
          <rect x="105" y="90" width="55" height="70" rx="4" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" stroke-dasharray="4"/>
        </svg>`,

        back: (c) => `<svg viewBox="0 0 340 320" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M60 55 L70 270 L165 270 L170 55 Z" fill="${c.body}" filter="url(#sh)"/>
          <path d="M170 55 L175 270 L270 270 L280 55 Z" fill="${c.body}" filter="url(#sh)"/>
          <rect x="60" y="40" width="220" height="26" rx="5" fill="${c.waistband}"/>
          <rect x="60" y="66" width="14" height="204" rx="4" fill="${c.side_stripes}"/>
          <rect x="266" y="66" width="14" height="204" rx="4" fill="${c.side_stripes}"/>
        </svg>`,

        side: (c) => `<svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
          <defs><filter id="sh"><feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/></filter></defs>
          <path d="M55 55 L65 270 L160 270 L160 55 Z" fill="${c.body}" filter="url(#sh)"/>
          <rect x="55" y="40" width="105" height="26" rx="5" fill="${c.waistband}"/>
          <rect x="148" y="66" width="12" height="204" rx="4" fill="${c.side_stripes}"/>
        </svg>`
      }
    }
  };

  /* ==========================================
     ICON LIBRARY
     ========================================== */
  const ICON_LIBRARY = [
    { id:'star', label:'Stern', emoji:'⭐', fa:'fa-star' },
    { id:'lightning', label:'Blitz', emoji:'⚡', fa:'fa-bolt' },
    { id:'fire', label:'Feuer', emoji:'🔥', fa:'fa-fire' },
    { id:'trophy', label:'Pokal', emoji:'🏆', fa:'fa-trophy' },
    { id:'shield', label:'Schild', emoji:'🛡️', fa:'fa-shield' },
    { id:'crown', label:'Krone', emoji:'👑', fa:'fa-crown' },
    { id:'soccer', label:'Fußball', emoji:'⚽', fa:'fa-futbol' },
    { id:'basketball', label:'Basketball', emoji:'🏀', fa:'fa-basketball' },
    { id:'flag', label:'Flagge', emoji:'🚩', fa:'fa-flag' },
    { id:'heart', label:'Herz', emoji:'❤️', fa:'fa-heart' },
    { id:'arrow-up', label:'Pfeil hoch', emoji:'⬆️', fa:'fa-arrow-up' },
    { id:'infinity', label:'Unendlich', emoji:'♾️', fa:'fa-infinity' },
    { id:'dna', label:'DNA', emoji:'🧬', fa:'fa-dna' },
    { id:'mountain', label:'Berg', emoji:'⛰️', fa:'fa-mountain' },
    { id:'wave', label:'Welle', emoji:'🌊', fa:'fa-water' },
  ];

  const PRESET_COLORS = [
    '#FFFFFF','#000000','#C8FF00','#FF3D5A','#1a3a6e',
    '#c8321e','#2a8a4e','#7c3aed','#f59e0b','#06b6d4',
    '#374151','#6b7280','#d97706','#059669','#dc2626',
    '#3b82f6','#8b5cf6','#ec4899','#f97316','#84cc16'
  ];

  const FONT_OPTIONS = [
    { label:'Barlow Condensed',  value:'Barlow Condensed, sans-serif' },
    { label:'Bebas Neue',        value:'Bebas Neue, sans-serif' },
    { label:'DM Sans',           value:'DM Sans, sans-serif' },
    { label:'Arial Black',       value:'Arial Black, sans-serif' },
    { label:'Impact',            value:'Impact, sans-serif' },
    { label:'Georgia',           value:'Georgia, serif' },
    { label:'Courier New',       value:'Courier New, monospace' },
    { label:'Helvetica',         value:'Helvetica, Arial, sans-serif' },
  ];

  /* ==========================================
     STATE
     ========================================== */
  let state = {
    productType: 'football_shirt',
    view: 'front',
    colors: {},
    selectedRegion: null,
    sizes: {},
    quantity: 1,
    activeLayer: null,
    uploadedImages: [],
    canvasStates: { front: null, back: null, side: null },
    zoom: 1,
    designName: 'Mein Design'
  };

  let canvas = null;

  /* ==========================================
     INIT
     ========================================== */
  function init() {
    const garment = GARMENTS[state.productType];
    state.colors = { ...garment.defaultColors };

    initCanvas();
    renderAll();
    bindEvents();
  }

  /* ==========================================
     CANVAS SETUP (Fabric.js)
     ========================================== */
  function initCanvas() {
    if (canvas) { canvas.dispose(); }

    canvas = new fabric.Canvas('design-canvas', {
      selection: true,
      preserveObjectStacking: true,
      backgroundColor: null,
    });

    canvas.setWidth(500);
    canvas.setHeight(560);

    canvas.on('selection:created', onObjectSelected);
    canvas.on('selection:updated', onObjectSelected);
    canvas.on('selection:cleared', onSelectionCleared);
    canvas.on('object:modified', syncLayers);
    canvas.on('object:added', syncLayers);
    canvas.on('object:removed', syncLayers);
  }

  /* ==========================================
     RENDER
     ========================================== */
  function renderAll() {
    renderGarment();
    renderIconLibrary();
    renderColorSwatches();
    renderSizeGrid();
    renderRegionButtons();
    updateProductTypeUI();
    syncLayers();
  }

  function renderGarment() {
    const garment = GARMENTS[state.productType];
    const svgFn = garment.views[state.view];
    if (!svgFn) return;

    const svgContainer = document.getElementById('garment-svg-container');
    if (!svgContainer) return;

    svgContainer.innerHTML = svgFn(state.colors);

    // Add click handlers to SVG regions
    const paths = svgContainer.querySelectorAll('path, rect');
    paths.forEach((p, i) => {
      p.style.cursor = 'pointer';
      p.addEventListener('click', (e) => {
        e.stopPropagation();
        handleGarmentRegionClick(e, i);
      });
    });
  }

  function handleGarmentRegionClick(e, idx) {
    const garment = GARMENTS[state.productType];
    const regionKeys = garment.regions;
    if (!regionKeys) return;

    const regionIndex = idx % regionKeys.length;
    const regionKey = regionKeys[regionIndex];

    state.selectedRegion = regionKey;
    showColorPopover(e.clientX, e.clientY, regionKey, state.colors[regionKey] || '#FFFFFF');
  }

  function renderColorSwatches() {
    const container = document.getElementById('color-swatches');
    if (!container) return;

    container.innerHTML = PRESET_COLORS.map(c => `
      <div class="color-swatch" style="background:${c}" data-color="${c}" title="${c}"></div>
    `).join('') + `
      <label class="color-custom-input" title="Eigene Farbe">
        <i class="fa-solid fa-plus"></i>
        <input type="color" style="opacity:0;position:absolute;width:0;height:0" id="custom-color-input">
      </label>
    `;

    container.querySelectorAll('.color-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        if (state.selectedRegion) {
          state.colors[state.selectedRegion] = sw.dataset.color;
          renderGarment();
          renderRegionButtons();
        }
        // Also apply to selected canvas object if it's text or shape
        const obj = canvas?.getActiveObject();
        if (obj && obj.type === 'i-text') {
          obj.set('fill', sw.dataset.color);
          canvas.renderAll();
        }
      });
    });

    const customInput = container.querySelector('#custom-color-input');
    customInput?.addEventListener('input', (e) => {
      if (state.selectedRegion) {
        state.colors[state.selectedRegion] = e.target.value;
        renderGarment();
        renderRegionButtons();
      }
    });
  }

  function renderRegionButtons() {
    const container = document.getElementById('garment-regions');
    if (!container) return;

    const garment = GARMENTS[state.productType];
    container.innerHTML = garment.regions.map(r => `
      <div class="garment-region-btn ${state.selectedRegion === r ? 'active' : ''}" data-region="${r}">
        <div class="region-swatch" style="background:${state.colors[r] || '#444'}"></div>
        <span class="region-name">${formatRegionName(r)}</span>
        <i class="fa-solid fa-pen region-edit-icon"></i>
      </div>
    `).join('');

    container.querySelectorAll('.garment-region-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        state.selectedRegion = btn.dataset.region;
        renderRegionButtons();
        const rect = btn.getBoundingClientRect();
        showColorPopover(rect.right + 8, rect.top, btn.dataset.region, state.colors[btn.dataset.region] || '#FFF');
      });
    });
  }

  function formatRegionName(key) {
    const map = {
      body: 'Körper', collar: 'Kragen', sleeves: 'Ärmel',
      side_panels: 'Seitenpanels', hood: 'Kapuze', pocket: 'Tasche',
      waistband: 'Bund', stripes: 'Streifen', side_stripes: 'Seitenstreifen',
      shorts: 'Shorts'
    };
    return map[key] || key;
  }

  function renderSizeGrid() {
    const container = document.getElementById('size-grid');
    if (!container) return;

    const sizes = ['XS','S','M','L','XL','XXL','3XL','Custom'];
    container.innerHTML = sizes.map(s => `
      <button class="size-btn ${state.sizes[s] > 0 ? 'active' : ''}" data-size="${s}">
        ${s === 'Custom' ? '<i class="fa-solid fa-pen"></i>' : s}
      </button>
    `).join('');

    container.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.size;
        if (s === 'Custom') {
          openCustomSizeModal();
          return;
        }
        if (state.sizes[s]) {
          delete state.sizes[s];
          btn.classList.remove('active');
        } else {
          state.sizes[s] = 1;
          btn.classList.add('active');
        }
        updatePrice();
      });
    });
  }

  function renderIconLibrary() {
    const grid = document.getElementById('icons-grid');
    if (!grid) return;

    grid.innerHTML = ICON_LIBRARY.map(icon => `
      <div class="icon-btn" data-icon="${icon.id}" title="${icon.label}">
        <i class="fa-solid ${icon.fa}"></i>
      </div>
    `).join('');

    grid.querySelectorAll('.icon-btn').forEach(btn => {
      btn.addEventListener('click', () => addIconToCanvas(btn.dataset.icon));
    });
  }

  function updateProductTypeUI() {
    document.querySelectorAll('.product-type-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.type === state.productType);
    });

    const garment = GARMENTS[state.productType];
    const garmentName = document.getElementById('current-garment-name');
    if (garmentName) garmentName.textContent = garment.label;

    updatePrice();
  }

  /* ==========================================
     COLOR POPOVER
     ========================================== */
  let colorPopover = null;

  function showColorPopover(x, y, regionKey, currentColor) {
    closeColorPopover();

    colorPopover = document.createElement('div');
    colorPopover.className = 'color-popover';
    colorPopover.innerHTML = `
      <div class="color-popover-title">${formatRegionName(regionKey)} Farbe</div>
      <input type="color" class="color-picker-wheel" value="${currentColor}">
      <div class="color-popover-title" style="margin-top:10px">Voreinstellungen</div>
      <div class="preset-colors">
        ${PRESET_COLORS.map(c => `<div class="color-swatch" style="background:${c}" data-color="${c}"></div>`).join('')}
      </div>
    `;

    // Position popover within viewport
    const vw = window.innerWidth, vh = window.innerHeight;
    let left = x + 8, top = y;
    if (left + 230 > vw) left = x - 238;
    if (top + 280 > vh) top = vh - 288;

    colorPopover.style.left = left + 'px';
    colorPopover.style.top = top + 'px';
    document.body.appendChild(colorPopover);

    const wheel = colorPopover.querySelector('.color-picker-wheel');
    wheel.addEventListener('input', (e) => {
      state.colors[regionKey] = e.target.value;
      renderGarment();
      renderRegionButtons();
    });

    colorPopover.querySelectorAll('.color-swatch').forEach(sw => {
      sw.addEventListener('click', () => {
        state.colors[regionKey] = sw.dataset.color;
        wheel.value = sw.dataset.color;
        renderGarment();
        renderRegionButtons();
      });
    });

    setTimeout(() => {
      document.addEventListener('click', closeColorPopover, { once: true });
    }, 10);
  }

  function closeColorPopover(e) {
    if (e && colorPopover?.contains(e.target)) return;
    colorPopover?.remove();
    colorPopover = null;
  }

  /* ==========================================
     CANVAS OPERATIONS
     ========================================== */
  function addText() {
    const textInput = document.getElementById('text-input');
    const fontSelect = document.getElementById('font-select');
    const fontSizeInput = document.getElementById('font-size-input');
    const textColor = document.getElementById('text-color-active')?.dataset.color || '#FFFFFF';
    const isBold = document.querySelector('.text-style-btn[data-style=bold]')?.classList.contains('active');
    const isItalic = document.querySelector('.text-style-btn[data-style=italic]')?.classList.contains('active');
    const isUpper = document.querySelector('.text-style-btn[data-style=upper]')?.classList.contains('active');

    const text = textInput?.value?.trim() || 'TEXT';
    const font = fontSelect?.value || 'Barlow Condensed, sans-serif';
    const size = parseInt(fontSizeInput?.value || 48);

    const obj = new fabric.IText(isUpper ? text.toUpperCase() : text, {
      left: 250,
      top: 200,
      fontFamily: font,
      fontSize: size,
      fill: textColor,
      fontWeight: isBold ? 'bold' : 'normal',
      fontStyle: isItalic ? 'italic' : 'normal',
      textAlign: 'center',
      originX: 'center',
      originY: 'center',
      padding: 8,
      borderColor: 'rgba(200,255,0,0.6)',
      cornerColor: '#C8FF00',
      cornerSize: 10,
      transparentCorners: false,
    });

    canvas.add(obj);
    canvas.setActiveObject(obj);
    canvas.renderAll();
    syncLayers();
  }

  function addIconToCanvas(iconId) {
    const icon = ICON_LIBRARY.find(i => i.id === iconId);
    if (!icon) return;

    // Use emoji-based text for icons (Font Awesome not easily renderable on canvas)
    const obj = new fabric.Text(icon.emoji, {
      left: 250,
      top: 200,
      fontSize: 64,
      originX: 'center',
      originY: 'center',
      borderColor: 'rgba(200,255,0,0.6)',
      cornerColor: '#C8FF00',
      cornerSize: 10,
      transparentCorners: false,
    });

    canvas.add(obj);
    canvas.setActiveObject(obj);
    canvas.renderAll();
    syncLayers();
    UI.toast(`${icon.label} hinzugefügt`, 'success');
  }

  async function handleImageUpload(file) {
    if (!file || !file.type.startsWith('image/')) {
      UI.toast('Bitte eine Bilddatei auswählen.', 'error');
      return;
    }

    // Quality validation
    const quality = await checkImageQuality(file);
    if (!quality.ok) {
      UI.toast(quality.message, 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;

      state.uploadedImages.push({ id: Date.now(), url: dataUrl, file });
      renderUploadedImages();

      fabric.Image.fromURL(dataUrl, (img) => {
        const maxW = 200, maxH = 200;
        const scale = Math.min(maxW / img.width, maxH / img.height);

        img.set({
          left: 250,
          top: 200,
          scaleX: scale,
          scaleY: scale,
          originX: 'center',
          originY: 'center',
          borderColor: 'rgba(200,255,0,0.6)',
          cornerColor: '#C8FF00',
          cornerSize: 10,
          transparentCorners: false,
        });

        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.renderAll();
        syncLayers();
        UI.toast('Bild erfolgreich hinzugefügt!', 'success');
      });
    };

    reader.readAsDataURL(file);
  }

  async function checkImageQuality(file) {
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const minPx = 800;
        const maxMB = 25;

        if (img.width < minPx || img.height < minPx) {
          resolve({ ok: false, message: `Bild zu klein (min. ${minPx}×${minPx}px für Druckqualität).` });
        } else if (file.size > maxMB * 1024 * 1024) {
          resolve({ ok: false, message: `Datei zu groß (max. ${maxMB}MB).` });
        } else {
          resolve({ ok: true });
        }
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve({ ok: false, message: 'Bild konnte nicht gelesen werden.' }); };
      img.src = url;
    });
  }

  function renderUploadedImages() {
    const grid = document.getElementById('uploaded-images-grid');
    if (!grid) return;

    grid.innerHTML = state.uploadedImages.map(img => `
      <div class="uploaded-img-card" data-id="${img.id}">
        <img src="${img.url}" alt="Upload">
        <div class="uploaded-img-del" onclick="Configurator.removeUploadedImage(${img.id})">
          <i class="fa-solid fa-trash"></i>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.uploaded-img-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.uploaded-img-del')) return;
        const imgData = state.uploadedImages.find(i => i.id == card.dataset.id);
        if (imgData) addImageFromUrl(imgData.url);
      });
    });
  }

  function removeUploadedImage(id) {
    state.uploadedImages = state.uploadedImages.filter(i => i.id !== id);
    renderUploadedImages();
  }

  function addImageFromUrl(url) {
    fabric.Image.fromURL(url, (img) => {
      const scale = Math.min(180 / img.width, 180 / img.height);
      img.set({
        left: 250, top: 200, scaleX: scale, scaleY: scale,
        originX: 'center', originY: 'center',
        borderColor: 'rgba(200,255,0,0.6)', cornerColor: '#C8FF00',
        cornerSize: 10, transparentCorners: false
      });
      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.renderAll();
      syncLayers();
    });
  }

  /* ==========================================
     LAYERS
     ========================================== */
  function syncLayers() {
    const container = document.getElementById('layers-list');
    if (!container) return;

    const objects = canvas.getObjects();
    if (!objects.length) {
      container.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.8rem">Noch keine Design-Elemente</div>`;
      return;
    }

    container.innerHTML = [...objects].reverse().map((obj, i) => {
      const idx = objects.length - 1 - i;
      const isActive = canvas.getActiveObject() === obj;
      const type = obj.type === 'i-text' || obj.type === 'text' ? 'Text' : 'Bild';
      const preview = obj.type === 'i-text' || obj.type === 'text' ? obj.text?.slice(0, 12) : '🖼';
      const typeIcon = type === 'Text' ? 'T' : '🖼';

      return `
        <div class="layer-item ${isActive ? 'selected' : ''}" data-idx="${idx}">
          <span class="layer-drag-handle">⠿</span>
          <div class="layer-thumb">${typeIcon}</div>
          <div class="layer-info">
            <div class="layer-name">${preview || type}</div>
            <div class="layer-type">${type} · Ebene ${idx + 1}</div>
          </div>
          <div class="layer-actions">
            <button class="layer-action-btn" data-action="up" data-idx="${idx}" title="Nach oben"><i class="fa-solid fa-arrow-up"></i></button>
            <button class="layer-action-btn" data-action="down" data-idx="${idx}" title="Nach unten"><i class="fa-solid fa-arrow-down"></i></button>
            <button class="layer-action-btn danger" data-action="del" data-idx="${idx}" title="Löschen"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.layer-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('.layer-action-btn')) return;
        const idx = parseInt(item.dataset.idx);
        canvas.setActiveObject(canvas.item(idx));
        canvas.renderAll();
        syncLayers();
      });
    });

    container.querySelectorAll('.layer-action-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.idx);
        const obj = canvas.item(idx);
        if (!obj) return;

        if (btn.dataset.action === 'del') {
          canvas.remove(obj);
        } else if (btn.dataset.action === 'up') {
          canvas.bringForward(obj);
        } else if (btn.dataset.action === 'down') {
          canvas.sendBackwards(obj);
        }
        canvas.renderAll();
        syncLayers();
      });
    });
  }

  /* ==========================================
     SELECTION / OBJECT PROPS
     ========================================== */
  function onObjectSelected() {
    const obj = canvas.getActiveObject();
    const panel = document.getElementById('obj-props-panel');
    if (!panel || !obj) return;

    panel.classList.add('visible');

    const xInput = panel.querySelector('[data-prop=x]');
    const yInput = panel.querySelector('[data-prop=y]');
    const wInput = panel.querySelector('[data-prop=w]');
    const rInput = panel.querySelector('[data-prop=r]');

    if (xInput) xInput.value = Math.round(obj.left);
    if (yInput) yInput.value = Math.round(obj.top);
    if (wInput) wInput.value = Math.round(obj.getScaledWidth());
    if (rInput) rInput.value = Math.round(obj.angle || 0);

    panel.querySelectorAll('[data-prop]').forEach(input => {
      input.onchange = () => {
        const val = parseFloat(input.value);
        switch (input.dataset.prop) {
          case 'x': obj.set('left', val); break;
          case 'y': obj.set('top', val); break;
          case 'r': obj.set('angle', val); break;
        }
        canvas.renderAll();
      };
    });

    syncLayers();
  }

  function onSelectionCleared() {
    const panel = document.getElementById('obj-props-panel');
    if (panel) panel.classList.remove('visible');
    syncLayers();
  }

  /* ==========================================
     VIEW SWITCHING
     ========================================== */
  function switchView(view) {
    // Save current canvas state
    state.canvasStates[state.view] = canvas.toJSON();

    state.view = view;
    renderGarment();

    // Load saved state for new view
    const saved = state.canvasStates[view];
    if (saved) {
      canvas.loadFromJSON(saved, () => {
        canvas.renderAll();
        syncLayers();
      });
    } else {
      canvas.clear();
      syncLayers();
    }

    document.querySelectorAll('.view-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.view === view);
    });
  }

  /* ==========================================
     PRICE CALCULATION
     ========================================== */
  function updatePrice() {
    const basePrices = {
      football_shirt: 24.90, football_shorts: 19.90,
      basketball_jersey: 22.90, basketball_shorts: 18.90,
      tshirt: 19.90, hoodie: 34.90
    };

    const base = basePrices[state.productType] || 24.90;
    const qty = state.quantity;
    let discount = qty >= 20 ? 0.85 : qty >= 10 ? 0.90 : qty >= 5 ? 0.95 : 1;
    const total = (base * qty * discount).toFixed(2);
    const unit = (base * discount).toFixed(2);

    const priceEl = document.getElementById('config-price');
    const unitEl = document.getElementById('config-price-unit');
    if (priceEl) priceEl.textContent = `€ ${total}`;
    if (unitEl) unitEl.textContent = `€ ${unit} / Stück`;
  }

  /* ==========================================
     SAVE / EXPORT
     ========================================== */
  async function saveDesign() {
    const user = window.Auth?.getUser();
    const config = getFullConfig();
    const preview = canvas.toDataURL({ format: 'png', quality: 0.8 });

    if (user) {
      await window.SupabaseClient.from('saved_designs').insert([{
        user_id: user.id,
        name: state.designName,
        product_type: state.productType,
        config: config,
        preview_url: preview
      }]);
      UI.toast('Design gespeichert!', 'success');
    } else {
      localStorage.setItem('fp_draft_design', JSON.stringify({ config, preview }));
      UI.toast('Design lokal gespeichert. Bitte einloggen zum Sync.', 'info');
    }
  }

  async function addToCart() {
    const config = getFullConfig();
    const cart = JSON.parse(localStorage.getItem('fp_cart') || '[]');
    cart.push({ id: Date.now(), ...config });
    localStorage.setItem('fp_cart', JSON.stringify(cart));
    UI.updateCartCount(cart.length);
    UI.toast('Zum Warenkorb hinzugefügt!', 'success');
  }

  function proceedToSummary() {
    const config = getFullConfig();
    localStorage.setItem('fp_pending_order', JSON.stringify(config));
    window.location.href = 'order-summary.html';
  }

  function getFullConfig() {
    return {
      productType: state.productType,
      productLabel: GARMENTS[state.productType].label,
      colors: { ...state.colors },
      sizes: { ...state.sizes },
      quantity: state.quantity,
      designName: state.designName,
      view: state.view,
      canvasData: {
        front: state.canvasStates.front || canvas.toJSON(),
        back: state.canvasStates.back,
        side: state.canvasStates.side
      },
      garmentSVG: GARMENTS[state.productType].views.front(state.colors),
      timestamp: new Date().toISOString()
    };
  }

  /* ==========================================
     UNDO / REDO (simple history)
     ========================================== */
  let history = [], historyIndex = -1;

  function pushHistory() {
    history = history.slice(0, historyIndex + 1);
    history.push(canvas.toJSON());
    historyIndex++;
  }

  function undo() {
    if (historyIndex <= 0) return;
    historyIndex--;
    canvas.loadFromJSON(history[historyIndex], () => canvas.renderAll());
  }

  function redo() {
    if (historyIndex >= history.length - 1) return;
    historyIndex++;
    canvas.loadFromJSON(history[historyIndex], () => canvas.renderAll());
  }

  /* ==========================================
     CUSTOM SIZE MODAL
     ========================================== */
  function openCustomSizeModal() {
    UI.openModal('custom-size-modal');
  }

  /* ==========================================
     EVENTS
     ========================================== */
  function bindEvents() {
    // Product type buttons
    document.querySelectorAll('.product-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.productType = btn.dataset.type;
        const garment = GARMENTS[state.productType];
        state.colors = { ...garment.defaultColors };
        state.selectedRegion = null;
        canvas.clear();
        syncLayers();
        renderAll();
      });
    });

    // View tabs
    document.querySelectorAll('.view-tab').forEach(tab => {
      tab.addEventListener('click', () => switchView(tab.dataset.view));
    });

    // Tool tabs
    document.querySelectorAll('.tool-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tool-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tool-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`panel-${tab.dataset.tool}`)?.classList.add('active');
      });
    });

    // Add text button
    document.getElementById('add-text-btn')?.addEventListener('click', addText);

    // Font select
    const fontSel = document.getElementById('font-select');
    if (fontSel) {
      fontSel.innerHTML = FONT_OPTIONS.map(f => `<option value="${f.value}">${f.label}</option>`).join('');
      fontSel.addEventListener('change', () => {
        const obj = canvas.getActiveObject();
        if (obj && (obj.type === 'i-text' || obj.type === 'text')) {
          obj.set('fontFamily', fontSel.value);
          canvas.renderAll();
        }
      });
    }

    // Text style buttons
    document.querySelectorAll('.text-style-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const style = btn.dataset.style;
        btn.classList.toggle('active');
        const obj = canvas.getActiveObject();
        if (!obj) return;
        if (style === 'bold') obj.set('fontWeight', btn.classList.contains('active') ? 'bold' : 'normal');
        if (style === 'italic') obj.set('fontStyle', btn.classList.contains('active') ? 'italic' : 'normal');
        if (style === 'upper' && obj.type === 'i-text') {
          obj.set('text', btn.classList.contains('active') ? obj.text.toUpperCase() : obj.text.toLowerCase());
        }
        canvas.renderAll();
      });
    });

    // Text color swatches
    const textColors = document.getElementById('text-color-swatches');
    if (textColors) {
      textColors.innerHTML = PRESET_COLORS.slice(0,10).map(c => `
        <div class="color-swatch" style="background:${c}" data-color="${c}"></div>
      `).join('');

      textColors.querySelectorAll('.color-swatch').forEach(sw => {
        sw.addEventListener('click', () => {
          document.getElementById('text-color-active')?.setAttribute('data-color', sw.dataset.color);
          const obj = canvas.getActiveObject();
          if (obj && (obj.type === 'i-text' || obj.type === 'text')) {
            obj.set('fill', sw.dataset.color);
            canvas.renderAll();
          }
        });
      });
    }

    // Upload zone
    const uploadZone = document.getElementById('upload-zone');
    const uploadInput = document.getElementById('upload-input');

    uploadZone?.addEventListener('click', () => uploadInput?.click());
    uploadZone?.addEventListener('dragover', (e) => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
    uploadZone?.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
    uploadZone?.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file) handleImageUpload(file);
    });

    uploadInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) handleImageUpload(file);
      uploadInput.value = '';
    });

    // Icons search
    const iconSearch = document.getElementById('icons-search');
    iconSearch?.addEventListener('input', () => {
      const q = iconSearch.value.toLowerCase();
      document.querySelectorAll('.icon-btn').forEach(btn => {
        btn.style.display = btn.title.toLowerCase().includes(q) ? '' : 'none';
      });
    });

    // Quantity
    document.getElementById('qty-minus')?.addEventListener('click', () => {
      if (state.quantity > 1) { state.quantity--; updateQtyDisplay(); }
    });
    document.getElementById('qty-plus')?.addEventListener('click', () => {
      if (state.quantity < 500) { state.quantity++; updateQtyDisplay(); }
    });
    const qtyVal = document.getElementById('qty-value');
    qtyVal?.addEventListener('change', () => {
      const v = parseInt(qtyVal.value);
      if (v >= 1 && v <= 500) state.quantity = v;
      updateQtyDisplay();
    });

    // Toolbar actions
    document.getElementById('toolbar-undo')?.addEventListener('click', undo);
    document.getElementById('toolbar-redo')?.addEventListener('click', redo);
    document.getElementById('toolbar-delete')?.addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (obj) { canvas.remove(obj); canvas.renderAll(); syncLayers(); }
    });
    document.getElementById('toolbar-center-h')?.addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (obj) { obj.centerH(); canvas.renderAll(); }
    });
    document.getElementById('toolbar-center-v')?.addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (obj) { obj.centerV(); canvas.renderAll(); }
    });
    document.getElementById('toolbar-flip-h')?.addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (obj) { obj.set('flipX', !obj.flipX); canvas.renderAll(); }
    });

    // Bottom bar
    document.getElementById('btn-save-design')?.addEventListener('click', saveDesign);
    document.getElementById('btn-add-cart')?.addEventListener('click', addToCart);
    document.getElementById('btn-summary')?.addEventListener('click', proceedToSummary);

    // Design name
    const nameInput = document.getElementById('design-name-input');
    nameInput?.addEventListener('blur', () => { state.designName = nameInput.value.trim() || 'Mein Design'; });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
        const obj = canvas.getActiveObject();
        if (obj) { canvas.remove(obj); canvas.renderAll(); syncLayers(); }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'y') { e.preventDefault(); redo(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        const obj = canvas.getActiveObject();
        if (obj) {
          obj.clone((clone) => {
            clone.set({ left: obj.left + 20, top: obj.top + 20 });
            canvas.add(clone);
            canvas.setActiveObject(clone);
            canvas.renderAll();
          });
        }
      }
    });

    // Zoom
    document.getElementById('zoom-in')?.addEventListener('click', () => {
      state.zoom = Math.min(state.zoom + 0.1, 2);
      applyZoom();
    });
    document.getElementById('zoom-out')?.addEventListener('click', () => {
      state.zoom = Math.max(state.zoom - 0.1, 0.5);
      applyZoom();
    });
    document.getElementById('zoom-reset')?.addEventListener('click', () => {
      state.zoom = 1;
      applyZoom();
    });

    // Canvas history tracking
    canvas.on('object:modified', pushHistory);
    canvas.on('object:added', pushHistory);
    canvas.on('object:removed', pushHistory);
  }

  function updateQtyDisplay() {
    const el = document.getElementById('qty-value');
    if (el) el.value = state.quantity;
    updatePrice();
  }

  function applyZoom() {
    const stage = document.getElementById('garment-stage');
    if (stage) stage.style.transform = `scale(${state.zoom})`;
  }

  /* ==========================================
     PUBLIC API
     ========================================== */
  return { init, removeUploadedImage, getFullConfig, saveDesign, addToCart };
})();

window.Configurator = Configurator;
document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page === 'configurator') {
    Configurator.init();
  }
});
