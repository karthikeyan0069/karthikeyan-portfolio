/**
 * Karthikeyan V. — Realistic 3D Universe Engine (V16)
 * - Bulletproof THREE.TextureLoader 3D Portrait (zero black frame, aspect-preserving cover UV)
 * - 10 connected 3D worlds along a winding illuminated boulevard
 * - 11 interactive holographic Skill displays in the AI Technology Lab
 * - 9 interactive Project Museum kiosks in the Project Exhibition Hall
 * - Complete 11-space NOVAA Digital Hub 3D Headquarters with glass partitions,
 *   animated glass elevator, sliding doors, and interactive department hotspots
 * - Living world: decorative walking NPCs, gliding outdoor hover-shuttles, particles & lights
 */
window.PortfolioWorld3D = (function () {
  'use strict';

  const ZONE_Z = [0, -40, -82, -130, -176, -216, -264, -308, -348, -388];

  const ZONE_THEMES = [
    { name: 'Home Pavilion', zenith: 0x05070f, mid: 0x10172b, horizon: 0x3b2c0c, fog: 0x080c17, key: 0xffe49e, accent: 0x38bdf8 },
    { name: 'University Campus', zenith: 0x060b18, mid: 0x122244, horizon: 0x2d3548, fog: 0x0a1326, key: 0xfff0c2, accent: 0x60a5fa },
    { name: 'AI Technology Lab', zenith: 0x040a14, mid: 0x09243d, horizon: 0x1a1d4a, fog: 0x071324, key: 0x38bdf8, accent: 0xecc039 },
    { name: 'Project Exhibition Hall', zenith: 0x060c12, mid: 0x0e252c, horizon: 0x33280d, fog: 0x09151c, key: 0x34d399, accent: 0xf4c928 },
    { name: 'AWS Leadership Arena', zenith: 0x060916, mid: 0x122240, horizon: 0x45260b, fog: 0x0a1224, key: 0xffa64d, accent: 0x38bdf8 },
    { name: 'Achievement Gallery', zenith: 0x0b0718, mid: 0x211442, horizon: 0x3f2d0f, fog: 0x110b24, key: 0xa78bfa, accent: 0xf4c928 },
    { name: 'NOVAA Digital Hub HQ', zenith: 0x060914, mid: 0x101830, horizon: 0x3b2a0b, fog: 0x0a0f1e, key: 0xffd75e, accent: 0x8b5cf6 },
    { name: 'NOVAA PAGES Sanctuary', zenith: 0x080a16, mid: 0x191b38, horizon: 0x3b2912, fog: 0x0d0f22, key: 0xf4c928, accent: 0xa78bfa },
    { name: 'NOVAA STUDY Campus', zenith: 0x050919, mid: 0x141f4a, horizon: 0x0c3c4f, fog: 0x0a1129, key: 0x818cf8, accent: 0x38bdf8 },
    { name: 'Contact Horizon', zenith: 0x070812, mid: 0x181730, horizon: 0x3d2d0f, fog: 0x0b0d1a, key: 0xf4c928, accent: 0xa78bfa }
  ];

  const SUBPAGE_THEMES = {
    about: ZONE_THEMES[1],
    skills: ZONE_THEMES[2],
    projects: ZONE_THEMES[3],
    experience: ZONE_THEMES[4],
    business: ZONE_THEMES[6],
    contact: ZONE_THEMES[9]
  };

  // All 11 requested interactive holographic skills (zero invented percentages)
  const SKILLS_HOLOGRAMS = [
    { title: 'Python', badge: 'PROGRAMMING', accent: '#ecc039', summary: 'Core programming language for AI/ML prototypes, automation scripts, Flask web backends, and Gemini API workflows.', tags: ['Backend', 'AI/ML', 'Scripting'] },
    { title: 'C++', badge: 'PROGRAMMING', accent: '#38bdf8', summary: 'Foundational systems and algorithmic programming strengthened through undergraduate computer science and AI coursework.', tags: ['Algorithms', 'Logic', 'Core CS'] },
    { title: 'HTML, CSS & JS', badge: 'WEB CORE', accent: '#ff9f43', summary: 'Semantic HTML5, responsive CSS3, and modern JavaScript powering client websites, interactive portfolios, and web apps.', tags: ['HTML5', 'CSS3', 'JavaScript'] },
    { title: 'React', badge: 'FRONTEND', accent: '#38bdf8', summary: 'Component-driven frontend architecture paired with Tailwind CSS and Bootstrap for fast, modern interfaces.', tags: ['React', 'Tailwind CSS', 'Bootstrap'] },
    { title: 'AI & Machine Learning', badge: 'CORE DEGREE', accent: '#a78bfa', summary: 'B.Sc. AI & ML fundamentals applied to practical prototypes including AI Invoice Audit and Smart Waste Segregation.', tags: ['B.Sc. AI & ML', 'Gemini API', 'Prototyping'] },
    { title: 'Flask', badge: 'BACKEND', accent: '#34d399', summary: 'Lightweight Python web framework paired with SQLite to ship API-driven MVPs like AI Invoice Audit.', tags: ['Python', 'SQLite', 'REST APIs'] },
    { title: 'AWS', badge: 'CLOUD & COMMUNITY', accent: '#ff9f43', summary: 'Cloud exploration and student builder advocacy as AWS Student Builder Campus Leader and Group Leader.', tags: ['Cloud', 'AWS Builders', 'Deployment'] },
    { title: 'UI/UX Design', badge: 'EXPERIENCE', accent: '#f472b6', summary: 'Human-centered layout, clear hierarchy, responsive design, and visual storytelling for apps and websites.', tags: ['Wireframing', 'Responsive UI', 'UX'] },
    { title: 'Figma', badge: 'DESIGN TOOL', accent: '#a78bfa', summary: 'Interface prototyping and visual systems alongside Adobe XD and Photoshop for web, mobile, and NOVAA brand assets.', tags: ['Figma', 'Adobe XD', 'Photoshop'] },
    { title: 'Kotlin', badge: 'MOBILE', accent: '#34d399', summary: 'Native Android development in Android Studio used to build EasyTask, a daily productivity planner app.', tags: ['Kotlin', 'Android Studio', 'Mobile'] },
    { title: 'Supabase', badge: 'DATABASE & AUTH', accent: '#38bdf8', summary: 'Backend-as-a-service powering RISEUP – VHSS study monitoring workflows, registrations, and approvals.', tags: ['Supabase', 'SQL', 'Vercel', 'GitHub'] }
  ];

  // All 9 existing portfolio projects (zero invented demo/repo links)
  const PROJECTS_DATA = [
    { title: 'EasyTask — Daily Planner', badge: 'ANDROID APP', accent: '#ecc039', summary: 'An Android task planner built with Kotlin and Android Studio to help users organise daily tasks, track completion and stay consistent. Demo and repository links can be added as they are published.', tags: ['Kotlin', 'Android Studio', 'Productivity'] },
    { title: 'RISEUP — VHSS', badge: 'IN DEVELOPMENT', accent: '#38bdf8', summary: 'A school-focused morning study monitoring app concept in development with Supabase, featuring student registration requests, principal approval and study progress visibility.', tags: ['HTML/CSS/JS', 'Supabase', 'Education'] },
    { title: 'AI Invoice Audit', badge: 'AI MVP', accent: '#34d399', summary: 'An AI invoice-audit MVP built with Flask and SQLite, using the Gemini API to help review invoice information and flag inconsistencies.', tags: ['Python', 'Flask', 'SQLite', 'Gemini API'] },
    { title: 'AI Smart Waste Segregation', badge: 'INTERNSHIP AI', accent: '#a78bfa', summary: 'An internship project exploring AI-assisted waste identification and segregation.', tags: ['AI/ML', 'Python', 'Sustainability'] },
    { title: 'Foodify', badge: 'WEB CONCEPT', accent: '#ff9f43', summary: 'A food-ordering application concept focused on a clear browsing experience and convenient user journeys.', tags: ['Web', 'UI/UX', 'Frontend'] },
    { title: 'Vivekananda School Website', badge: 'INSTITUTIONAL', accent: '#ecc039', summary: 'A school website presenting institutional information, achievements and admission enquiry pathways.', tags: ['Web development', 'Responsive UI'] },
    { title: 'Namma Call Taxi', badge: 'CLIENT WEBSITE', accent: '#38bdf8', summary: 'Frontend website project for a local taxi service.', tags: ['HTML', 'CSS', 'JavaScript'] },
    { title: 'Radha Beauty Parlour', badge: 'CLIENT WEBSITE', accent: '#f472b6', summary: 'Business website designed to present services and make enquiries easier.', tags: ['Web', 'UI'] },
    { title: 'Triumph Lap World', badge: 'CLIENT WEBSITE', accent: '#34d399', summary: 'E-commerce website concept with product browsing and shopping experience.', tags: ['Web', 'E-commerce'] }
  ];

  // NOVAA HQ 11-space interactive department hotspot metadata
  const NOVAA_DEPARTMENTS = {
    exterior: { badge: 'NOVAA HQ · 01', title: 'Exterior Building & NOVAA Signage', summary: 'Dark navy, obsidian, and glass corporate headquarters crowned with illuminated golden NOVAA Digital Hub signage: Innovate. Automate. Elevate.', tags: ['NOVAA Digital Hub', 'Innovate', 'Elevate'] },
    entrance: { badge: 'NOVAA HQ · 02', title: 'Main Entrance & Sliding Glass Doors', summary: 'Automated double sliding glass doors welcoming visitors from the connected 3D boulevard straight into the NOVAA atrium.', tags: ['Auto Glass Doors', 'Main Atrium'] },
    reception: { badge: 'NOVAA HQ · 03', title: 'Reception Desk', summary: 'Curved obsidian-and-gold reception counter with digital welcome terminal greeting clients, students, and collaborators.', tags: ['Front Desk', 'Client Welcome'] },
    lounge: { badge: 'NOVAA HQ · 04', title: 'Visitor Waiting Lounge', summary: 'Modern glass-table and lounge seating space near the atrium entrance for guests and project discussions.', tags: ['Visitor Lounge', 'Hospitality'] },
    workstations: { badge: 'NOVAA HQ · 05', title: 'Employee Workstations', summary: 'Structured dual-monitor workspace designed for future team growth — supporting Karthikeyan\'s long-term vision of creating opportunities where people can learn, contribute and earn.', tags: ['Team Vision', 'Workstations'] },
    webdev: { badge: 'NOVAA HQ · 06', title: 'Web Development Department', summary: 'Dedicated glass-partitioned web engineering bay focused on client websites, responsive UI, landing pages, and web applications.', tags: ['HTML/CSS/JS', 'React', 'Vercel'] },
    studio: { badge: 'NOVAA HQ · 07', title: 'UI/UX Design Studio', summary: 'Creative design studio for UI/UX systems, branding, visual communication, and social media creatives.', tags: ['Figma', 'Branding', 'Social Creatives'] },
    ailab: { badge: 'NOVAA HQ · 08', title: 'AI Development Laboratory', summary: 'Practical AI integration and workflow laboratory building Gemini API prototypes and WhatsApp automation solutions.', tags: ['AI Integration', 'WhatsApp Automation'] },
    conference: { badge: 'NOVAA HQ · 09', title: 'Conference Room', summary: 'Glass-walled boardroom equipped with an executive meeting table, seating, and large LED presentation screen for client strategy sessions.', tags: ['Meeting Table', 'Client Reviews'] },
    founder: { badge: 'NOVAA HQ · 10', title: 'Founder / CEO Private Office', summary: 'Private executive corner glass suite for Karthikeyan V., guiding NOVAA Digital Hub\'s transition from digital services toward product-focused ventures like NOVAA PAGES and NOVAA STUDY.', tags: ['Karthikeyan V.', 'Founder Vision'] },
    collab: { badge: 'NOVAA HQ · 11', title: 'Creative Collaboration Space', summary: 'Open central breakout space beneath the NOVAA branding LED monolith for brainstorming, product planning, and peer learning.', tags: ['Collaboration', 'Product Ideation'] }
  };

  function getPathX(z) {
    return Math.sin(z * 0.025) * 5.0;
  }

  function activateFallback(host) {
    if (host) host.classList.add('webgl-fallback');
  }

  // Exact aspect-preserving cover UV fit so portrait is NEVER stretched or distorted
  function applyCoverUV(tex, targetAspect) {
    if (!tex || !tex.image || !tex.image.width || !tex.image.height) return;
    const imgAspect = tex.image.width / tex.image.height;
    tex.wrapS = window.THREE.ClampToEdgeWrapping;
    tex.wrapT = window.THREE.ClampToEdgeWrapping;
    if (imgAspect > targetAspect) {
      // Image wider than frame: crop left/right cleanly
      const scaleX = targetAspect / imgAspect;
      tex.repeat.set(scaleX, 1);
      tex.offset.set((1 - scaleX) / 2, 0);
    } else {
      // Image taller than frame: crop top/bottom favoring upper face framing
      const scaleY = imgAspect / targetAspect;
      tex.repeat.set(1, scaleY);
      tex.offset.set(0, (1 - scaleY) * 0.72);
    }
    tex.needsUpdate = true;
  }

  let activePortraitMat = null;
  let activeTHREE = null;
  let activePortraitAspect = 2.85 / 3.80; // Exact 0.75 (768x1024) aspect ratio of portrait.jpg
  let portraitStatusEl = null;

  function setPortraitStatus(msg, isError) {
    if (!portraitStatusEl) return;
    portraitStatusEl.textContent = msg;
    portraitStatusEl.style.color = isError ? '#fbbf24' : '#34d399';
  }

  function configureTextureColorSpace(THREE, tex) {
    tex.anisotropy = 4;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) {
      tex.colorSpace = THREE.SRGBColorSpace;
    } else if ('encoding' in tex && THREE.sRGBEncoding) {
      tex.encoding = THREE.sRGBEncoding;
    }
  }

  function loadPortraitFromURL(url, label, fallbackUrl) {
    if (!activePortraitMat || !activeTHREE) return;
    const THREE = activeTHREE;
    setPortraitStatus('Loading real portrait...', false);
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      function (tex) {
        configureTextureColorSpace(THREE, tex);
        applyCoverUV(tex, activePortraitAspect);
        if (activePortraitMat.map && activePortraitMat.map !== tex) {
          activePortraitMat.map.dispose();
        }
        activePortraitMat.map = tex;
        activePortraitMat.color.setHex(0xffffff);
        activePortraitMat.needsUpdate = true;
        setPortraitStatus(label || 'Real portrait active in 3D ✓', false);
      },
      undefined,
      function () {
        if (fallbackUrl && fallbackUrl !== url) {
          loadPortraitFromURL(fallbackUrl, 'Real portrait active in 3D ✓', null);
        } else {
          setPortraitStatus('Could not load assets/portrait.jpg — click Load Portrait Photo to select manually', true);
        }
      }
    );
  }

  // Safe real-photo loader for 3D planes/circles (http:// asset first, file:// data-URI fallback)
  function loadRealPhotoTexture(THREE, mat, assetPath, fallbackDataUri, uvFn) {
    const isFile = window.location.protocol === 'file:';
    const primary = isFile ? (fallbackDataUri || assetPath) : assetPath;
    const secondary = isFile ? null : (fallbackDataUri || null);
    const loader = new THREE.TextureLoader();

    function attempt(url, nextUrl) {
      if (!url) return;
      loader.load(
        url,
        function (tex) {
          configureTextureColorSpace(THREE, tex);
          if (typeof uvFn === 'function') uvFn(tex);
          if (mat.map && mat.map !== tex) mat.map.dispose();
          mat.map = tex;
          mat.color.setHex(0xffffff);
          mat.needsUpdate = true;
        },
        undefined,
        function () {
          if (nextUrl) attempt(nextUrl, null);
        }
      );
    }
    attempt(primary, secondary);
  }

  // Exact 1:1 aspect-preserving UV crop for the wide team photograph inside the circular 3D frame
  // Keeps all 6 team members centered and completely undistorted (zero face stretching).
  function applyTeamCircleUV(tex) {
    if (!tex || !tex.image || !tex.image.width || !tex.image.height) return;
    const imgAspect = tex.image.width / tex.image.height; // ~2.226 for 1024x460
    tex.wrapS = window.THREE.ClampToEdgeWrapping;
    tex.wrapT = window.THREE.ClampToEdgeWrapping;
    if (imgAspect > 1.0) {
      const scaleX = 1.0 / imgAspect; // exact 1:1 square aspect inside circle
      // Team stands across x = 0.20..0.56 -> center u around 0.388
      const centerU = 0.388;
      const offsetX = Math.max(0, Math.min(1 - scaleX, centerU - scaleX * 0.5));
      tex.repeat.set(scaleX, 0.96);
      tex.offset.set(offsetX, 0.02);
    } else {
      const scaleY = imgAspect;
      tex.repeat.set(1, scaleY);
      tex.offset.set(0, (1 - scaleY) * 0.5);
    }
    tex.needsUpdate = true;
  }

  function setPortraitFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
      // Data URI NEVER taints WebGL — works identically on file:// and https://!
      loadPortraitFromURL(ev.target.result, 'Real portrait active in 3D ✓');
    };
    reader.readAsDataURL(file);
  }

  function init(options) {
    const host = document.getElementById('world');
    if (!host) return null;

    portraitStatusEl = document.getElementById('portraitStatus');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof window.THREE === 'undefined') {
      activateFallback(host);
      return null;
    }

    const THREE = window.THREE;
    activeTHREE = THREE;
    const Shaders = window.UniverseShaders;
    const TexGen = window.UniverseTextures;
    const isHome = Boolean(options && options.isHome);
    const pageKey = (options && options.pageKey) || 'about';
    const onSelectObject = (options && options.onSelectObject) || null;
    const isMobile = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      activateFallback(host);
      return null;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    } else if ('outputEncoding' in renderer && THREE.sRGBEncoding) {
      renderer.outputEncoding = THREE.sRGBEncoding;
    }
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    if (!isMobile) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    host.appendChild(renderer.domElement);

    renderer.domElement.addEventListener('webglcontextlost', function (e) {
      e.preventDefault();
      activateFallback(host);
    });

    const scene = new THREE.Scene();
    const firstTheme = isHome ? ZONE_THEMES[0] : (SUBPAGE_THEMES[pageKey] || ZONE_THEMES[0]);
    scene.fog = new THREE.FogExp2(firstTheme.fog, isHome ? 0.011 : 0.02);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 60 : 50,
      window.innerWidth / window.innerHeight,
      0.1,
      270
    );
    camera.position.set(0, 2.4, 10.5);

    // ---------------------------------------------------------
    // SKY DOME
    // ---------------------------------------------------------
    const skyUniforms = {
      uTime: { value: 0 },
      uZenith: { value: new THREE.Color(firstTheme.zenith) },
      uMid: { value: new THREE.Color(firstTheme.mid) },
      uHorizon: { value: new THREE.Color(firstTheme.horizon) }
    };

    let skyDome = null;
    if (Shaders) {
      skyDome = new THREE.Mesh(
        new THREE.SphereGeometry(190, 32, 20),
        new THREE.ShaderMaterial({
          vertexShader: Shaders.skyVertex,
          fragmentShader: Shaders.skyFragment,
          uniforms: skyUniforms,
          side: THREE.BackSide,
          depthWrite: false
        })
      );
      scene.add(skyDome);
    }

    // ---------------------------------------------------------
    // LIGHTING RIG
    // ---------------------------------------------------------
    const hemi = new THREE.HemisphereLight(0xfef3d0, 0x161d34, 1.38);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xffe6aa, 1.9);
    sunLight.position.set(16, 28, 18);
    if (!isMobile) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(1024, 1024);
      sunLight.shadow.bias = -0.0005;
      sunLight.shadow.normalBias = 0.02;
      sunLight.shadow.radius = 2.5;
    }
    scene.add(sunLight);

    const followLightA = new THREE.PointLight(firstTheme.key, 4.0, 48, 1.5);
    scene.add(followLightA);

    const followLightB = new THREE.PointLight(firstTheme.accent, 3.2, 48, 1.5);
    scene.add(followLightB);

    // ---------------------------------------------------------
    // SHARED PBR MATERIALS
    // ---------------------------------------------------------
    const M = {
      obsidian: new THREE.MeshStandardMaterial({ color: 0x0d111d, metalness: 0.58, roughness: 0.3 }),
      navy: new THREE.MeshStandardMaterial({ color: 0x121a2f, metalness: 0.48, roughness: 0.38 }),
      charcoal: new THREE.MeshStandardMaterial({ color: 0x192033, metalness: 0.4, roughness: 0.46 }),
      slate: new THREE.MeshStandardMaterial({ color: 0x253048, metalness: 0.32, roughness: 0.52 }),
      ivory: new THREE.MeshStandardMaterial({ color: 0xf4efe2, metalness: 0.12, roughness: 0.44 }),
      gold: new THREE.MeshStandardMaterial({
        color: 0xecc039, metalness: 0.85, roughness: 0.2,
        emissive: 0x5c4100, emissiveIntensity: 0.38
      }),
      goldGlow: new THREE.MeshBasicMaterial({ color: 0xffe07d }),
      electric: new THREE.MeshStandardMaterial({
        color: 0x38bdf8, metalness: 0.5, roughness: 0.25,
        emissive: 0x0e567d, emissiveIntensity: 0.65
      }),
      violet: new THREE.MeshStandardMaterial({
        color: 0x9d7bff, metalness: 0.5, roughness: 0.25,
        emissive: 0x391c78, emissiveIntensity: 0.62
      }),
      emerald: new THREE.MeshStandardMaterial({
        color: 0x34d399, metalness: 0.48, roughness: 0.28,
        emissive: 0x0a4d38, emissiveIntensity: 0.52
      }),
      amber: new THREE.MeshStandardMaterial({
        color: 0xff9f43, metalness: 0.55, roughness: 0.25,
        emissive: 0x692f06, emissiveIntensity: 0.5
      }),
      glass: new THREE.MeshStandardMaterial({
        color: 0x93c5fd, metalness: 0.22, roughness: 0.08,
        transparent: true, opacity: 0.22
      }),
      glassViolet: new THREE.MeshStandardMaterial({
        color: 0xa78bfa, metalness: 0.22, roughness: 0.1,
        transparent: true, opacity: 0.24
      }),
      lawn: new THREE.MeshStandardMaterial({ color: 0x102924, roughness: 0.85 }),
      foliage: new THREE.MeshStandardMaterial({ color: 0x1b4d3e, roughness: 0.72 }),
      trunk: new THREE.MeshStandardMaterial({ color: 0x423022, roughness: 0.9 }),
      npcBody: new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.3, roughness: 0.5, emissive: 0x082a40, emissiveIntensity: 0.35 }),
      npcHead: new THREE.MeshStandardMaterial({ color: 0xf4efe2, metalness: 0.2, roughness: 0.4 }),
      collegeWhite: new THREE.MeshStandardMaterial({ color: 0xeef1f5, metalness: 0.08, roughness: 0.48 }),
      collegePlaster: new THREE.MeshStandardMaterial({ color: 0xdbe2ec, metalness: 0.06, roughness: 0.58 }),
      collegeWindow: new THREE.MeshStandardMaterial({ color: 0x16243a, metalness: 0.72, roughness: 0.14, emissive: 0x0b1f38, emissiveIntensity: 0.35 }),
      collegeRoofRed: new THREE.MeshStandardMaterial({ color: 0x8f342d, metalness: 0.18, roughness: 0.65 }),
      sandstone: new THREE.MeshStandardMaterial({ color: 0xbcb096, metalness: 0.0, roughness: 0.9, emissive: 0x1c1914, emissiveIntensity: 0.24 }),
      campusLawn: new THREE.MeshStandardMaterial({ color: 0x1e4a38, metalness: 0.0, roughness: 0.92, emissive: 0x0a1e17, emissiveIntensity: 0.3 }),
      asphalt: new THREE.MeshStandardMaterial({ color: 0x262b36, metalness: 0.1, roughness: 0.9 }),
      ironGate: new THREE.MeshStandardMaterial({ color: 0x1a1e26, metalness: 0.78, roughness: 0.35 }),
      lushGreen: new THREE.MeshStandardMaterial({ color: 0x236339, roughness: 0.78 }),
      deepGreen: new THREE.MeshStandardMaterial({ color: 0x174528, roughness: 0.82 }),
      cyanGlow: new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      labWall: new THREE.MeshStandardMaterial({ color: 0x0e1628, metalness: 0.52, roughness: 0.34 }),
      labDesk: new THREE.MeshStandardMaterial({ color: 0x182238, metalness: 0.42, roughness: 0.35 }),
      museumMarble: new THREE.MeshStandardMaterial({ color: 0x111522, metalness: 0.38, roughness: 0.22 })
    };

    // ---------------------------------------------------------
    // AMBIENT BOKEH PARTICLES
    // ---------------------------------------------------------
    const pCount = isHome ? (isMobile ? 900 : 2200) : (isMobile ? 420 : 850);
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pScale = new Float32Array(pCount);
    const pPhase = new Float32Array(pCount);
    const pCol = new Float32Array(pCount * 3);
    const colSet = [
      new THREE.Color(0xffe07d),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x9d7bff),
      new THREE.Color(0x34d399),
      new THREE.Color(0xf7f3e8)
    ];

    const zSpan = isHome ? 430 : 70;
    for (let i = 0; i < pCount; i++) {
      const pz = 18 - Math.random() * zSpan;
      pPos[i * 3] = getPathX(pz) + (Math.random() - 0.5) * 60;
      pPos[i * 3 + 1] = 0.5 + Math.random() * 24;
      pPos[i * 3 + 2] = pz;
      pScale[i] = 0.6 + Math.random() * 2.0;
      pPhase[i] = Math.random() * Math.PI * 2;
      const c = colSet[i % colSet.length];
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aScale', new THREE.BufferAttribute(pScale, 1));
    pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
    pGeo.setAttribute('aColor', new THREE.BufferAttribute(pCol, 3));

    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uVelocity: { value: 0 }
    };

    const particles = new THREE.Points(
      pGeo,
      Shaders
        ? new THREE.ShaderMaterial({
            vertexShader: Shaders.particleVertex,
            fragmentShader: Shaders.particleFragment,
            uniforms: particleUniforms,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending
          })
        : new THREE.PointsMaterial({ color: 0xecc039, size: 0.08, transparent: true, opacity: 0.7 })
    );
    scene.add(particles);

    const interactiveObjects = [];
    const animList = [];
    const slidingDoors = [];
    const portalUniforms = [];
    const npcs = [];
    const vehicles = [];
    let hqElevator = null;
    let studyPortalGroup = null;
    let studyPortalHovered = false;
    let studyPortalActivate = 0;

    function makeClickable(mesh, payload) {
      mesh.userData.interactive = payload;
      interactiveObjects.push(mesh);
      return mesh;
    }

    // Decorative stylized environmental NPC builder (never presented as real employees)
    function spawnDecorativeNPC(parent, startX, startZ, endX, endZ, speed, phase) {
      const npc = new THREE.Group();
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.1, 8), M.npcBody);
      torso.position.y = 0.75;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), M.npcHead);
      head.position.y = 1.48;
      npc.add(torso, head);
      npc.position.set(startX, 0.12, startZ);
      parent.add(npc);
      npcs.push({ obj: npc, sx: startX, sz: startZ, ex: endX, ez: endZ, speed: speed, phase: phase });
    }

    // Interactive pulsing hotspot beacon for NOVAA HQ rooms
    function addRoomHotspot(parent, x, y, z, deptKey) {
      const dept = NOVAA_DEPARTMENTS[deptKey];
      if (!dept) return;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 1), M.goldGlow);
      orb.position.set(x, y, z);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.03, 8, 24), M.electric);
      ring.rotation.x = Math.PI / 2;
      orb.add(ring);
      parent.add(orb);
      animList.push({ obj: orb, type: 'bob', baseY: y, amp: 0.16, speed: 2.2, phase: x + z });
      animList.push({ obj: orb, type: 'spinY', speed: 0.9 });
      makeClickable(orb, {
        label: 'NOVAA HQ · ' + dept.title,
        badge: dept.badge,
        title: dept.title,
        summary: dept.summary,
        tags: dept.tags,
        link: 'business.html',
        linkText: 'Explore NOVAA Page ↗'
      });
    }

    let cameraCurve = null;
    let lookCurve = null;

    if (isHome) {
      // -------------------------------------------------------
      // 1. CONTINUOUS TERRAIN, WINDING BOULEVARD & SKY-LANE VEHICLES
      // -------------------------------------------------------
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(200, 480),
        new THREE.MeshStandardMaterial({ color: 0x080b15, roughness: 0.92, metalness: 0.12 })
      );
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(0, -0.08, -195);
      ground.receiveShadow = true;
      scene.add(ground);

      const grid = new THREE.GridHelper(460, 115, 0x3b3114, 0x161c2e);
      grid.position.set(0, -0.05, -195);
      grid.material.transparent = true;
      grid.material.opacity = 0.24;
      scene.add(grid);

      const roadSegments = 166;
      const segLen = 2.65;
      const roadInst = new THREE.InstancedMesh(new THREE.BoxGeometry(5.8, 0.16, segLen + 0.15), M.obsidian, roadSegments);
      const stripL = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.19, segLen + 0.12), M.gold, roadSegments);
      const stripR = new THREE.InstancedMesh(new THREE.BoxGeometry(0.14, 0.19, segLen + 0.12), M.electric, roadSegments);

      const bollardCount = 120;
      const bollardInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.08, 0.1, 1.15, 8), M.charcoal, bollardCount);
      const bollardCapInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 8, 8), M.goldGlow, bollardCount);

      const dummy = new THREE.Object3D();
      for (let i = 0; i < roadSegments; i++) {
        const z = 14 - i * 2.55;
        const x = getPathX(z);
        const nextX = getPathX(z - 2.55);
        const yaw = Math.atan2(nextX - x, -2.55);

        dummy.position.set(x, 0, z);
        dummy.rotation.set(0, yaw, 0);
        dummy.updateMatrix();
        roadInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x - Math.cos(yaw) * 2.85, 0.02, z + Math.sin(yaw) * 2.85);
        dummy.updateMatrix();
        stripL.setMatrixAt(i, dummy.matrix);

        dummy.position.set(x + Math.cos(yaw) * 2.85, 0.02, z - Math.sin(yaw) * 2.85);
        dummy.updateMatrix();
        stripR.setMatrixAt(i, dummy.matrix);
      }

      let bIdx = 0;
      for (let i = 0; i < 60 && bIdx < bollardCount - 1; i++) {
        const z = 10 - i * 6.7;
        const x = getPathX(z);
        [-3.4, 3.4].forEach(function (side) {
          dummy.position.set(x + side, 0.58, z);
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          bollardInst.setMatrixAt(bIdx, dummy.matrix);

          dummy.position.set(x + side, 1.2, z);
          dummy.updateMatrix();
          bollardCapInst.setMatrixAt(bIdx, dummy.matrix);
          bIdx++;
        });
      }
      scene.add(roadInst, stripL, stripR, bollardInst, bollardCapInst);

      // Gateway arches between zones
      for (let zIdx = 0; zIdx < ZONE_Z.length - 1; zIdx++) {
        const midZ = (ZONE_Z[zIdx] + ZONE_Z[zIdx + 1]) * 0.5;
        const mx = getPathX(midZ);
        const arch = new THREE.Mesh(
          new THREE.TorusGeometry(4.7, 0.14, 12, 48, Math.PI),
          zIdx % 2 === 0 ? M.gold : M.electric
        );
        arch.position.set(mx, 0.1, midZ);
        scene.add(arch);
      }

      // Animated Futuristic Hover-Vehicles gliding along outdoor sky-lanes
      const shuttleCount = isMobile ? 3 : 6;
      for (let v = 0; v < shuttleCount; v++) {
        const shuttle = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 2.8), M.navy);
        const canopy = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.28, 1.4), M.electric);
        canopy.position.set(0, 0.28, 0.1);
        const headGlow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.12), M.goldGlow);
        headGlow.position.set(0, 0, -1.42);
        const tailGlow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.12), M.violet);
        tailGlow.position.set(0, 0, 1.42);
        shuttle.add(body, canopy, headGlow, tailGlow);
        scene.add(shuttle);
        vehicles.push({
          obj: shuttle,
          side: v % 2 === 0 ? -1 : 1,
          laneOffset: 15 + (v % 3) * 4.5,
          y: 6.5 + (v % 3) * 2.8,
          z: 10 - v * 62,
          speed: (v % 2 === 0 ? -1 : 1) * (14 + (v % 3) * 4)
        });
      }

      // -------------------------------------------------------
      // ZONE 00 — PERSONAL WORLD & BULLETPROOF 3D PORTRAIT FRAME
      // -------------------------------------------------------
      {
        const z0 = ZONE_Z[0];
        const x0 = getPathX(z0);
        const g = new THREE.Group();
        g.position.set(x0, 0, z0);
        scene.add(g);

        const plaza = new THREE.Mesh(new THREE.CylinderGeometry(11.4, 12.0, 0.25, 48), M.obsidian);
        plaza.position.y = 0.05;
        plaza.receiveShadow = true;
        g.add(plaza);

        const goldRing = new THREE.Mesh(new THREE.TorusGeometry(9.8, 0.08, 12, 64), M.gold);
        goldRing.rotation.x = Math.PI / 2;
        goldRing.position.y = 0.2;
        g.add(goldRing);

        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
          if (Math.abs(Math.sin(ang)) < 0.28) continue;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 6.4, 16), M.charcoal);
          col.position.set(Math.cos(ang) * 9.4, 3.2, Math.sin(ang) * 9.4);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.26, 0.28, 16), M.gold);
          cap.position.y = 3.2;
          col.add(cap);
          g.add(col);
        }

        const canopy = new THREE.Mesh(new THREE.TorusGeometry(9.4, 0.18, 14, 64), M.gold);
        canopy.rotation.x = Math.PI / 2;
        canopy.position.y = 6.5;
        g.add(canopy);

        // Cinematic overhead spotlight illuminating the portrait frame
        const portraitSpot = new THREE.SpotLight(0xffe8a3, 3.4, 24, Math.PI / 4, 0.45);
        portraitSpot.position.set(3.4, 8.2, 3.5);
        g.add(portraitSpot);

        // GRAND 3D PORTRAIT FRAME (with THREE.TextureLoader + file:// taint guard)
        const portraitGroup = new THREE.Group();
        portraitGroup.position.set(3.4, 2.8, -1.6);
        portraitGroup.rotation.y = -0.34;
        g.add(portraitGroup);
        portraitSpot.target = portraitGroup;

        const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.15, 0.55, 32), M.obsidian);
        pedestal.position.y = -2.5;
        const pedRing = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.05, 10, 48), M.gold);
        pedRing.rotation.x = Math.PI / 2;
        pedRing.position.y = -2.22;
        portraitGroup.add(pedestal, pedRing);

        const outerFrame = new THREE.Mesh(new THREE.BoxGeometry(3.18, 4.14, 0.24), M.gold);
        const innerBack = new THREE.Mesh(new THREE.BoxGeometry(2.96, 3.92, 0.26), M.obsidian);
        const rimGlow = new THREE.Mesh(new THREE.BoxGeometry(3.26, 4.22, 0.08), M.goldGlow);
        rimGlow.position.z = -0.14;
        portraitGroup.add(outerFrame, innerBack, rimGlow);

        const isFileProtocol = window.location.protocol === 'file:';
        const fallbackMsg = 'Loading Karthikeyan V. portrait...';

        const fallbackTex = TexGen ? TexGen.createPortraitFallbackTexture(THREE, fallbackMsg) : null;
        const portraitMat = new THREE.MeshBasicMaterial({ map: fallbackTex, color: 0xffffff });
        activePortraitMat = portraitMat;

        // Exact 0.75 aspect ratio (2.85 x 3.80) matching portrait.jpg (768 x 1024)
        const portraitPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 3.80), portraitMat);
        portraitPlane.position.z = 0.16;
        portraitGroup.add(portraitPlane);

        // Permanent zero-black-frame loading pipeline:
        // - On http:// / https://, load assets/portrait.jpg via THREE.TextureLoader (falling back to embedded data URI if unavailable).
        // - On file://, load embedded window.PORTRAIT_DATA_URI directly so Chrome/Edge never taint WebGL into a black rectangle!
        if (!isFileProtocol) {
          loadPortraitFromURL('assets/portrait.jpg', 'assets/portrait.jpg loaded in 3D ✓', window.PORTRAIT_DATA_URI || null);
        } else if (window.PORTRAIT_DATA_URI) {
          loadPortraitFromURL(window.PORTRAIT_DATA_URI, 'Real portrait loaded in 3D ✓', null);
        } else {
          setPortraitStatus('file:// mode: click "Load Portrait Photo" or run via local server for assets/portrait.jpg', true);
        }

        // Double golden + electric orbital rings around portrait
        const pHalo1 = new THREE.Mesh(new THREE.TorusGeometry(2.58, 0.036, 12, 64), M.gold);
        pHalo1.rotation.set(0.35, 0.22, 0);
        const pHalo2 = new THREE.Mesh(new THREE.TorusGeometry(2.92, 0.022, 12, 64), M.electric);
        pHalo2.rotation.set(-0.4, 0.5, 0.2);
        portraitGroup.add(pHalo1, pHalo2);
        animList.push({ obj: pHalo1, type: 'spinZ', speed: 0.32 });
        animList.push({ obj: pHalo2, type: 'spinY', speed: -0.25 });
        animList.push({ obj: portraitGroup, type: 'bob', baseY: 2.8, amp: 0.13, speed: 1.0, phase: 0 });

        makeClickable(portraitPlane, {
          label: 'Karthikeyan V. — 3D Portrait',
          badge: '00 · PERSONAL PAVILION',
          title: 'Karthikeyan V.',
          summary: 'AI & Machine Learning Student, Developer, UI/UX Designer and Founder of NOVAA Digital Hub from Karur, Tamil Nadu. Automatic portrait loading uses THREE.TextureLoader on assets/portrait.jpg with exact aspect-ratio preservation.',
          tags: ['B.Sc. AI & ML', 'Developer', 'UI/UX Designer', 'Entrepreneur'],
          link: 'about.html',
          linkText: 'Open About Page ↗'
        });
      }

      // -------------------------------------------------------
      // ZONE 01 — ABOUT: SRI AMARAAVATHI COLLEGE (REAL ARCHITECTURE FROM REFERENCE PHOTO)
      // -------------------------------------------------------
      {
        const z1 = ZONE_Z[1];
        const x1 = getPathX(z1);
        const g = new THREE.Group();
        g.position.set(x1, 0, z1);
        scene.add(g);

        // Soft radial contact shadow material (grounds buildings & trees cleanly without darkening pathways)
        const contactShadowMat = (function () {
          const c = document.createElement('canvas');
          c.width = 128; c.height = 128;
          const ctx = c.getContext('2d');
          const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
          grad.addColorStop(0, 'rgba(6, 10, 18, 0.42)');
          grad.addColorStop(0.55, 'rgba(6, 10, 18, 0.18)');
          grad.addColorStop(1, 'rgba(6, 10, 18, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 128, 128);
          const tex = new THREE.CanvasTexture(c);
          return new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
        })();

        // Campus landscaped grounds — cleanly tiered BELOW boulevard road (road top = +0.08, lawn top = +0.02 -> zero z-fighting!)
        const campusGround = new THREE.Mesh(new THREE.BoxGeometry(42, 0.14, 30), M.campusLawn);
        campusGround.position.set(4, -0.05, -1);
        g.add(campusGround);

        // Curved Sandstone Forecourt Plaza — positioned cleanly outside road & bollards (left edge x=+3.6 > road edge +2.9, top = +0.055)
        const forecourt = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 0.11, 36), M.sandstone);
        forecourt.position.set(9.4, 0.0, 1.5);
        g.add(forecourt);

        // Semicircular manicured green lawn island right in front of the entrance portico (sits cleanly on forecourt)
        const lawnIsland = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.55, 0.18, 28), M.lushGreen);
        lawnIsland.position.set(9.6, 0.1, 1.6);
        const lawnCurb = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.07, 8, 32), M.collegeWhite);
        lawnCurb.rotation.x = Math.PI / 2;
        lawnCurb.position.set(9.6, 0.19, 1.6);
        g.add(lawnIsland, lawnCurb);

        // Subtle architectural contact shadow beneath the main college complex
        const buildingShadow = new THREE.Mesh(new THREE.PlaneGeometry(24, 15), contactShadowMat);
        buildingShadow.rotation.x = -Math.PI / 2;
        buildingShadow.rotation.z = Math.PI * 0.44;
        buildingShadow.position.set(14.5, 0.032, -2.5);
        g.add(buildingShadow);

        // Tall White Campus Flagpole on the forecourt edge (matching photo)
        const flagBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.28, 12), M.collegeWhite);
        flagBase.position.set(6.2, 0.22, 2.4);
        const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 6.2, 8), M.collegeWhite);
        flagPole.position.set(6.2, 3.3, 2.4);
        g.add(flagBase, flagPole);

        // MAIN COLLEGE ARCHITECTURAL COMPLEX (matching IMG_0784-1-1-1024x683.webp)
        const college = new THREE.Group();
        college.position.set(14.5, 0, -2.5);
        college.rotation.y = -Math.PI * 0.44;
        g.add(college);

        // A) Iconic Central Cantilevered 2-Story Entrance Portico Block
        const porticoGroup = new THREE.Group();
        porticoGroup.position.set(0, 0, 3.8);
        college.add(porticoGroup);

        const porticoSteps = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.35, 3.8), M.sandstone);
        porticoSteps.position.set(0, 0.18, 0.4);
        const porticoLobby = new THREE.Mesh(new THREE.BoxGeometry(5.6, 5.4, 3.2), M.collegePlaster);
        porticoLobby.position.set(0, 2.8, -1.0);
        const porticoGlass = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.4, 0.15), M.collegeWindow);
        porticoGlass.position.set(0, 1.4, 0.62);
        const porticoUpperSlab = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.42, 4.4), M.collegeWhite);
        porticoUpperSlab.position.set(0, 3.1, 0.6);
        const porticoRoof = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.52, 4.8), M.collegeWhite);
        porticoRoof.position.set(0, 5.8, 0.6);
        const porticoParapet = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.45, 4.6), M.collegePlaster);
        porticoParapet.position.set(0, 6.25, 0.6);
        porticoGroup.add(porticoSteps, porticoLobby, porticoGlass, porticoUpperSlab, porticoRoof, porticoParapet);

        // Vertical slender portico columns + signature diagonal white structural struts (left side, matching photo!)
        [-2.9, -1.4, 1.4, 2.9].forEach(function (px) {
          const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.6, 0.24), M.collegeWhite);
          col.position.set(px, 2.85, 2.55);
          porticoGroup.add(col);
        });
        [-2.35, -1.85].forEach(function (dx) {
          const strut = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 0.22), M.collegeWhite);
          strut.position.set(dx, 1.65, 2.55);
          strut.rotation.z = -0.34;
          porticoGroup.add(strut);
        });

        // Authentic Dark-Navy College Fascia Signboard mounted right on the portico beam
        const fasciaTex = TexGen.createSignTexture(THREE, {
          bgA: '#0b182c',
          bgB: '#122645',
          accent: '#ecc039',
          kicker: 'ESTD · KARUR, TAMIL NADU',
          title: 'SRI AMARAAVATHI COLLEGE',
          subtitle: 'OF ARTS AND SCIENCE · B.Sc. AI & Machine Learning'
        });
        const fasciaSign = new THREE.Mesh(new THREE.BoxGeometry(6.1, 1.35, 0.16), [
          M.navy, M.navy, M.navy, M.navy,
          new THREE.MeshBasicMaterial({ map: fasciaTex }), M.navy
        ]);
        fasciaSign.position.set(0, 4.65, 2.85);
        porticoGroup.add(fasciaSign);

        // B) Sweeping Left & Right 2-Story White Academic Wings with Rhythmic Pilasters & Recessed Windows
        function buildAcademicWing(length, xOff, zOff, rotY, bays) {
          const wing = new THREE.Group();
          wing.position.set(xOff, 0, zOff);
          wing.rotation.y = rotY;
          const body = new THREE.Mesh(new THREE.BoxGeometry(length, 5.8, 4.2), M.collegeWhite);
          body.position.y = 2.9;
          const midBand = new THREE.Mesh(new THREE.BoxGeometry(length + 0.16, 0.28, 4.38), M.collegePlaster);
          midBand.position.y = 3.0;
          const roofParapet = new THREE.Mesh(new THREE.BoxGeometry(length + 0.22, 0.45, 4.44), M.collegeWhite);
          roofParapet.position.y = 6.0;
          wing.add(body, midBand, roofParapet);

          const step = length / bays;
          for (let b = 0; b < bays; b++) {
            const bx = -length / 2 + step * (b + 0.5);
            // Vertical architectural concrete fin/pilaster
            const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 5.8, 0.36), M.collegeWhite);
            fin.position.set(-length / 2 + step * b, 2.9, 2.18);
            wing.add(fin);
            // Ground floor & upper floor recessed dark-tinted windows
            const winLow = new THREE.Mesh(new THREE.BoxGeometry(step * 0.62, 1.35, 0.1), M.collegeWindow);
            winLow.position.set(bx, 1.55, 2.12);
            const winUp = new THREE.Mesh(new THREE.BoxGeometry(step * 0.62, 1.35, 0.1), M.collegeWindow);
            winUp.position.set(bx, 4.45, 2.12);
            // Window sunshade chajja (characteristic South Indian campus architecture)
            const shadeUp = new THREE.Mesh(new THREE.BoxGeometry(step * 0.72, 0.1, 0.35), M.collegePlaster);
            shadeUp.position.set(bx, 5.18, 2.24);
            wing.add(winLow, winUp, shadeUp);
          }
          college.add(wing);
        }

        // Left sweeping classroom wing (angled forward-left matching aerial photo)
        buildAcademicWing(13.5, -8.8, 0.2, 0.18, 7);
        // Right sweeping classroom wing (angled forward-right matching aerial photo)
        buildAcademicWing(10.5, 7.8, 0.4, -0.22, 5);
        // Rear academic block & red-roofed auditorium visible behind right wing
        buildAcademicWing(13.0, -1.5, -6.2, 0.04, 6);
        const redAudBody = new THREE.Mesh(new THREE.BoxGeometry(8.4, 4.6, 4.0), M.collegePlaster);
        redAudBody.position.set(8.8, 2.3, -6.2);
        const redAudRoof = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.55, 4.6), M.collegeRoofRed);
        redAudRoof.position.set(8.8, 4.85, -6.2);
        redAudRoof.rotation.x = 0.14;
        college.add(redAudBody, redAudRoof);

        // C) Iconic White-Pillared Main Entrance Compound Wall, Security Cabin & Wrought-Iron Double Gates
        const gateGroup = new THREE.Group();
        gateGroup.position.set(5.2, 0, 10.6);
        gateGroup.rotation.y = -0.35;
        g.add(gateGroup);

        [-4.2, -1.3, 1.3, 4.2].forEach(function (gx) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.5, 0.62), M.collegeWhite);
          post.position.set(gx, 1.25, 0);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.2, 0.76), M.gold);
          cap.position.set(gx, 2.55, 0);
          gateGroup.add(post, cap);
        });
        // Central white security cabin between the double entrance gates
        const guardCabin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.1, 1.5), M.collegeWhite);
        guardCabin.position.set(0, 1.05, 0);
        const guardWin = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.75, 0.1), M.collegeWindow);
        guardWin.position.set(0, 1.3, 0.76);
        const ironGateL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.75, 0.08), M.ironGate);
        ironGateL.position.set(-2.75, 0.95, 0);
        const ironGateR = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.75, 0.08), M.ironGate);
        ironGateR.position.set(2.75, 0.95, 0);
        const wallExtL = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.65, 0.28), M.collegePlaster);
        wallExtL.position.set(-7.1, 0.82, 0);
        const wallExtR = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.65, 0.28), M.collegePlaster);
        wallExtR.position.set(7.1, 0.82, 0);
        gateGroup.add(guardCabin, guardWin, ironGateL, ironGateR, wallExtL, wallExtR);

        // D) Realistic Multi-Layered Tropical Trees & Palm Trees (zero artificial green cones!)
        function addTropicalTree(tx, tz, scale) {
          const t = new THREE.Group();
          t.position.set(tx, 0, tz);
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * scale, 0.22 * scale, 1.8 * scale, 8), M.trunk);
          trunk.position.y = 0.9 * scale;
          const c1 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15 * scale, 1), M.lushGreen);
          c1.position.set(0, 2.35 * scale, 0);
          const c2 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88 * scale, 1), M.deepGreen);
          c2.position.set(0.55 * scale, 2.1 * scale, 0.35 * scale);
          const c3 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.82 * scale, 1), M.lushGreen);
          c3.position.set(-0.5 * scale, 2.2 * scale, -0.3 * scale);
          const tShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.8 * scale, 2.8 * scale), contactShadowMat);
          tShadow.rotation.x = -Math.PI / 2;
          tShadow.position.y = 0.032;
          t.add(trunk, c1, c2, c3, tShadow);
          g.add(t);
        }

        function addPalmTree(px, pz) {
          const p = new THREE.Group();
          p.position.set(px, 0, pz);
          const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 3.6, 8), M.trunk);
          trunk.position.y = 1.8;
          p.add(trunk);
          for (let f = 0; f < 6; f++) {
            const ang = (f / 6) * Math.PI * 2;
            const frond = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 1.65), M.lushGreen);
            frond.position.set(Math.sin(ang) * 0.72, 3.55, Math.cos(ang) * 0.72);
            frond.rotation.set(0.38, ang, 0);
            p.add(frond);
          }
          g.add(p);
        }

        [[-6.8, 7.2, 1.15], [-7.4, -2.5, 1.25], [-6.5, -9.8, 1.1], [7.2, -10.5, 1.2], [11.5, 7.8, 1.1], [4.6, 6.2, 0.85]].forEach(function (tr) {
          addTropicalTree(tr[0], tr[1], tr[2]);
        });
        addPalmTree(9.2, 1.6);
        addPalmTree(7.8, -3.8);
        addPalmTree(11.8, 4.6);

        // E) Clickable Architectural Campus Photo & Information Board (loads real college-reference.jpg)
        const photoMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        loadRealPhotoTexture(THREE, photoMat, 'assets/college-reference.jpg', window.COLLEGE_PHOTO_DATA_URI, function (tex) {
          applyCoverUV(tex, 4.4 / 2.6);
        });
        const photoBoard = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.8, 0.2), [
          M.gold, M.gold, M.gold, M.gold, photoMat, M.obsidian
        ]);
        photoBoard.position.set(5.4, 2.35, 4.2);
        photoBoard.rotation.y = -0.45;
        const photoStandL = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.4, 8), M.gold);
        photoStandL.position.set(4.5, 0.7, 4.6);
        const photoStandR = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.4, 8), M.gold);
        photoStandR.position.set(6.3, 0.7, 3.8);
        g.add(photoBoard, photoStandL, photoStandR);

        const collegePayload = {
          label: 'Sri Amaraavathi College — Real Campus',
          badge: '01 · UNIVERSITY CAMPUS',
          title: 'Sri Amaraavathi College of Arts and Science, Karur',
          image: window.location.protocol === 'file:' ? (window.COLLEGE_PHOTO_DATA_URI || 'assets/college-reference.jpg') : 'assets/college-reference.jpg',
          imageAlt: 'Sri Amaraavathi College of Arts and Science, Karur campus photograph',
          summary: 'Second-year B.Sc. Artificial Intelligence and Machine Learning student at Sri Amaraavathi College of Arts and Science, Karur. Learning by building practical projects across web development, Android apps, AI/ML and UI/UX.',
          tags: ['B.Sc. AI & ML', 'Karur, Tamil Nadu', 'Curiosity', 'Ownership', 'Impact'],
          link: 'about.html',
          linkText: 'Read Full Story ↗'
        };
        makeClickable(photoBoard, collegePayload);
        makeClickable(fasciaSign, collegePayload);

        // Balanced 3-point architectural campus illumination (even floor & pathway visibility, no harsh dark patches)
        const campusKeyLight = new THREE.PointLight(0xfff0cc, 1.75, 40, 1.15);
        campusKeyLight.position.set(10.5, 10.0, 5.5);
        const campusFillLeft = new THREE.PointLight(0xd8e8ff, 1.55, 38, 1.15);
        campusFillLeft.position.set(-7.0, 9.0, 2.5);
        const campusRearFill = new THREE.PointLight(0xffe8ba, 1.25, 34, 1.15);
        campusRearFill.position.set(6.0, 7.5, -8.5);
        g.add(campusKeyLight, campusFillLeft, campusRearFill);

        if (!isMobile) {
          spawnDecorativeNPC(g, 5.2, 6.2, 5.2, -3.5, 0.32, 0.2);
          spawnDecorativeNPC(g, -4.6, -5.0, -4.6, 5.5, 0.28, 1.8);
        }
      }

      // -------------------------------------------------------
      // ZONE 02 — SKILLS: COMPLETE FUTURISTIC AI RESEARCH LABORATORY (z = -82)
      // -------------------------------------------------------
      {
        const z2 = ZONE_Z[2];
        const x2 = getPathX(z2);
        const g = new THREE.Group();
        g.position.set(x2, 0, z2);
        scene.add(g);

        // Enclosed Lab Architectural Floor, Ceiling, Side Glass Walls & Ribbed Steel Arches
        const labFloor = new THREE.Mesh(new THREE.BoxGeometry(26, 0.24, 28), M.obsidian);
        labFloor.position.y = 0.06;
        g.add(labFloor);

        // Glowing cyan data conduit strips inlaid in the lab floor
        [-8.5, -4.4, 4.4, 8.5].forEach(function (fx) {
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 25), M.cyanGlow);
          strip.position.set(fx, 0.2, 0);
          g.add(strip);
        });

        // Side architectural glass walls with brushed charcoal mullions + cyan light bars
        [-12.8, 12.8].forEach(function (wx) {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 7.6, 27.6), M.glass);
          wall.position.set(wx, 3.9, 0);
          const baseSkirt = new THREE.Mesh(new THREE.BoxGeometry(0.36, 1.1, 27.8), M.labWall);
          baseSkirt.position.set(wx, 0.65, 0);
          const topBeam = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 28.0), M.labWall);
          topBeam.position.set(wx, 7.75, 0);
          const cyanBar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 26.5), M.cyanGlow);
          cyanBar.position.set(wx + (wx < 0 ? 0.22 : -0.22), 1.35, 0);
          g.add(wall, baseSkirt, topBeam, cyanBar);

          for (let mz = -12; mz <= 12; mz += 6) {
            const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.8, 0.42), M.charcoal);
            mullion.position.set(wx, 3.9, mz);
            g.add(mullion);
          }
        });

        // Vaulted Ceiling Structure with Overhead Blue/Cyan LED Light Panels
        const ceiling = new THREE.Mesh(new THREE.BoxGeometry(26.4, 0.35, 28.4), M.navy);
        ceiling.position.y = 8.0;
        g.add(ceiling);
        for (let cz = -10; cz <= 10; cz += 5) {
          const rib = new THREE.Mesh(new THREE.BoxGeometry(25.6, 0.28, 0.32), M.charcoal);
          rib.position.set(0, 7.75, cz);
          const led = new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.08, 0.35), cz % 10 === 0 ? M.electric : M.cyanGlow);
          led.position.set(0, 7.65, cz + 1.6);
          g.add(rib, led);
        }

        // Animated Sliding Glass Lab Entrance Doors
        const frameL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.8, 0.6), M.charcoal);
        frameL.position.set(-3.4, 2.9, 13.8);
        const frameR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 5.8, 0.6), M.charcoal);
        frameR.position.set(3.4, 2.9, 13.8);
        const frameTop = new THREE.Mesh(new THREE.BoxGeometry(7.5, 0.55, 0.7), M.electric);
        frameTop.position.set(0, 5.8, 13.8);
        const leafL = new THREE.Mesh(new THREE.BoxGeometry(3.0, 5.2, 0.14), M.glass);
        leafL.position.set(-1.55, 2.65, 13.8);
        const leafR = new THREE.Mesh(new THREE.BoxGeometry(3.0, 5.2, 0.14), M.glass);
        leafR.position.set(1.55, 2.65, 13.8);
        g.add(frameL, frameR, frameTop, leafL, leafR);
        slidingDoors.push({ worldZ: z2 + 13.8, leafL: leafL, leafR: leafR, closedOffset: 1.55, openOffset: 4.3 });

        // Massive Back-Wall Overhead AI Data Visualization LED Display (above exit portal so camera passes cleanly underneath!)
        const backLed = new THREE.Mesh(
          new THREE.PlaneGeometry(16.0, 2.9),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              bgA: '#040d1c',
              bgB: '#09243d',
              accent: '#38bdf8',
              kicker: 'AI RESEARCH FACILITY · LIVE TELEMETRY',
              title: 'Python · AI/ML · Web Dev · UI/UX',
              subtitle: '11 Interactive Skill Consoles · Gemini API · Flask · React · AWS · Figma'
            })
          })
        );
        backLed.position.set(0, 5.85, -13.4);
        g.add(backLed);

        // 4 DEDICATED GLASS-PARTITIONED RESEARCH WORKSTATION BAYS
        // (Python, AI/ML, Web Development, UI/UX — realistic desks, multi-monitors, chairs & glass partitions)
        const labBays = [
          { x: -8.6, z: 5.8, rotY: 0.35, accent: '#ecc039', bay: 'STATION 01 · PYTHON & BACKEND', title: 'Python & Flask Bay', body: 'Python scripting, Flask APIs, SQLite databases, and Gemini API automation prototypes.', tags: ['Python', 'Flask', 'SQLite'] },
          { x: 8.6, z: 5.8, rotY: -0.35, accent: '#a78bfa', bay: 'STATION 02 · AI & ML LAB', title: 'AI & Machine Learning Bay', body: 'Applied B.Sc. AI/ML experiments including AI Invoice Audit and Smart Waste Segregation.', tags: ['AI/ML', 'Gemini API', 'Models'] },
          { x: -8.6, z: -4.2, rotY: 0.35, accent: '#38bdf8', bay: 'STATION 03 · WEB ENGINEERING', title: 'Web Development Bay', body: 'Responsive client websites and web apps built with HTML5, CSS3, JavaScript, React & Supabase.', tags: ['React', 'JS', 'Supabase'] },
          { x: 8.6, z: -4.2, rotY: -0.35, accent: '#f472b6', bay: 'STATION 04 · DESIGN STUDIO', title: 'UI/UX Design Bay', body: 'Wireframing, visual hierarchy, interactive prototypes, and brand systems in Figma & Adobe XD.', tags: ['Figma', 'UI/UX', 'Design'] }
        ];

        labBays.forEach(function (b) {
          const bay = new THREE.Group();
          bay.position.set(b.x, 0, b.z);
          bay.rotation.y = b.rotY;
          g.add(bay);

          // Glass partition divider behind workstation
          const divider = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.6, 0.1), M.glass);
          divider.position.set(0, 1.9, -2.0);
          const divFrame = new THREE.Mesh(new THREE.BoxGeometry(5.7, 0.1, 0.16), M.electric);
          divFrame.position.set(0, 3.7, -2.0);

          // Realistic workstation desk + glowing edge trim
          const desk = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.85, 1.5), M.labDesk);
          desk.position.set(0, 0.5, 0);
          const deskTrim = new THREE.Mesh(new THREE.BoxGeometry(4.48, 0.06, 1.56), M.electric);
          deskTrim.position.set(0, 0.94, 0);

          // Ergonomic chair
          const chairSeat = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.12, 0.72), M.slate);
          chairSeat.position.set(0, 0.55, 1.15);
          const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.85, 0.1), M.slate);
          chairBack.position.set(0, 1.0, 1.48);

          // Dual glowing computer monitors + keyboard
          const monTex = TexGen.createScreenTexture(THREE, {
            accent: b.accent, badge: b.bay, title: b.title, body: b.body, tags: b.tags
          });
          const monMat = new THREE.MeshBasicMaterial({ map: monTex });
          const monL = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 0.08), [M.obsidian, M.obsidian, M.obsidian, M.obsidian, monMat, M.obsidian]);
          monL.position.set(-0.92, 1.48, -0.22);
          monL.rotation.y = 0.16;
          const monR = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.95, 0.08), [M.obsidian, M.obsidian, M.obsidian, M.obsidian, monMat, M.obsidian]);
          monR.position.set(0.92, 1.48, -0.22);
          monR.rotation.y = -0.16;
          const kb = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.34), M.obsidian);
          kb.position.set(0, 0.98, 0.28);

          bay.add(divider, divFrame, desk, deskTrim, chairSeat, chairBack, monL, monR, kb);

          makeClickable(monL, {
            label: 'AI Lab · ' + b.title,
            badge: '02 · ' + b.bay,
            title: b.title,
            summary: b.body,
            tags: b.tags,
            link: 'skills.html',
            linkText: 'Explore Full Skills Page ↗'
          });
          makeClickable(monR, {
            label: 'AI Lab · ' + b.title,
            badge: '02 · ' + b.bay,
            title: b.title,
            summary: b.body,
            tags: b.tags,
            link: 'skills.html',
            linkText: 'Explore Full Skills Page ↗'
          });
        });

        // ALL 11 INTERACTIVE HOLOGRAPHIC SKILL DISPLAYS — explicitly oriented toward the incoming camera (+Z)!
        SKILLS_HOLOGRAMS.forEach(function (sk, idx) {
          const isLeft = idx % 2 === 0;
          const row = Math.floor(idx / 2); // 0..5
          const sx = isLeft ? -5.1 : 5.1;
          const sz = 9.2 - row * 3.8;
          const sy = 3.65 + (idx % 2) * 0.35;

          const tex = TexGen.createScreenTexture(THREE, {
            accent: sk.accent,
            badge: sk.badge,
            title: sk.title,
            body: sk.summary,
            tags: sk.tags
          });
          const scr = new THREE.Mesh(new THREE.BoxGeometry(1.85, 2.25, 0.08), [
            M.electric, M.electric, M.electric, M.electric,
            new THREE.MeshBasicMaterial({ map: tex }), M.obsidian
          ]);
          scr.position.set(sx, sy, sz);
          // Face cleanly inward and forward toward the camera (+Z) so front texture is ALWAYS readable!
          scr.rotation.y = isLeft ? 0.42 : -0.42;
          g.add(scr);
          animList.push({ obj: scr, type: 'bob', baseY: sy, amp: 0.08, speed: 1.4, phase: idx * 0.55 });

          makeClickable(scr, {
            label: 'Skill · ' + sk.title,
            badge: '02 · AI LAB · ' + sk.badge,
            title: sk.title,
            summary: sk.summary,
            tags: sk.tags,
            link: 'skills.html',
            linkText: 'Explore Full Skills Page ↗'
          });
        });

        // Lab blue/cyan ambient lighting
        const labLight1 = new THREE.PointLight(0x38bdf8, 3.0, 28, 1.5);
        labLight1.position.set(-5, 5.5, 2);
        const labLight2 = new THREE.PointLight(0x60a5fa, 2.8, 28, 1.5);
        labLight2.position.set(5, 5.5, -4);
        g.add(labLight1, labLight2);
      }

      // -------------------------------------------------------
      // ZONE 03 — PROJECTS: 3D TECHNOLOGY EXHIBITION HALL (z = -130)
      // -------------------------------------------------------
      {
        const z3 = ZONE_Z[3];
        const x3 = getPathX(z3);
        const g = new THREE.Group();
        g.position.set(x3, 0, z3);
        scene.add(g);

        for (let r = -3; r <= 3; r++) {
          const rib = new THREE.Mesh(
            new THREE.TorusGeometry(11.0, 0.22, 10, 48, Math.PI),
            r % 2 === 0 ? M.charcoal : M.gold
          );
          rib.position.set(0, 0, r * 4.6);
          g.add(rib);
        }

        const hallSign = new THREE.Mesh(
          new THREE.PlaneGeometry(7.6, 2.3),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              accent: '#34d399',
              kicker: '03 · TECHNOLOGY MUSEUM',
              title: 'Project Exhibition Hall',
              subtitle: 'Click any of the 9 project display stations to inspect'
            })
          })
        );
        hallSign.position.set(0, 6.4, 12.0);
        g.add(hallSign);

        PROJECTS_DATA.forEach(function (proj, idx) {
          const side = idx % 2 === 0 ? -1 : 1;
          const row = Math.floor(idx / 2);
          const pz = 9.0 - row * 4.6;
          const px = side * 6.0;

          const station = new THREE.Group();
          station.position.set(px, 0, pz);
          station.rotation.y = side === -1 ? 0.85 : -0.85;
          g.add(station);

          const base = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.9, 1.25), M.obsidian);
          base.position.y = 0.45;
          const trim = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.08, 1.35), M.gold);
          trim.position.y = 0.92;

          const tex = TexGen.createScreenTexture(THREE, {
            accent: proj.accent,
            badge: proj.badge,
            title: proj.title,
            body: proj.summary,
            tags: proj.tags
          });
          const kiosk = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.75, 0.14), [
            M.obsidian, M.obsidian, M.obsidian, M.obsidian,
            new THREE.MeshBasicMaterial({ map: tex }), M.obsidian
          ]);
          kiosk.position.y = 2.55;
          station.add(base, trim, kiosk);

          makeClickable(kiosk, {
            label: 'Project · ' + proj.title,
            badge: proj.badge,
            title: proj.title,
            summary: proj.summary,
            tags: proj.tags,
            link: 'projects.html',
            linkText: 'View All Projects ↗'
          });
        });

        if (!isMobile) {
          spawnDecorativeNPC(g, -3.5, 7.0, -3.5, -7.0, 0.28, 0.5);
          spawnDecorativeNPC(g, 3.6, -6.5, 3.6, 6.5, 0.32, 2.4);
        }
      }

      // -------------------------------------------------------
      // ZONE 04 — EXPERIENCE: AWS LEADERSHIP ARENA (z = -176)
      // -------------------------------------------------------
      {
        const z4 = ZONE_Z[4];
        const x4 = getPathX(z4);
        const g = new THREE.Group();
        g.position.set(x4, 0, z4);
        scene.add(g);

        for (let t = 0; t < 3; t++) {
          const tier = new THREE.Mesh(
            new THREE.CylinderGeometry(8.5 + t * 2.2, 8.8 + t * 2.2, 0.45, 36, 1, true, Math.PI * 0.15, Math.PI * 0.7),
            M.charcoal
          );
          tier.position.set(0, 0.35 + t * 0.65, 1.5);
          g.add(tier);
        }

        const stage = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.2, 0.6, 32), M.obsidian);
        stage.position.set(4.2, 0.3, -2.5);
        const stageRim = new THREE.Mesh(new THREE.TorusGeometry(5.7, 0.08, 10, 48), M.amber);
        stageRim.rotation.x = Math.PI / 2;
        stageRim.position.set(4.2, 0.62, -2.5);
        const podium = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.4, 0.7), M.gold);
        podium.position.set(3.2, 1.3, -1.6);
        g.add(stage, stageRim, podium);

        const ledTex = TexGen.createSignTexture(THREE, {
          bgA: '#0b1326',
          bgB: '#2b1908',
          accent: '#ff9f43',
          kicker: '04 · AWS STUDENT BUILDER LEADERSHIP',
          title: '300+ Builder Center Signups',
          subtitle: 'AWS Student Builder Campus Leader & Group Leader · Sri Amaraavathi College'
        });
        const ledWall = new THREE.Mesh(new THREE.BoxGeometry(8.8, 3.6, 0.25), [
          M.obsidian, M.obsidian, M.obsidian, M.obsidian,
          new THREE.MeshBasicMaterial({ map: ledTex }), M.obsidian
        ]);
        ledWall.position.set(4.6, 3.1, -5.6);
        ledWall.rotation.y = -0.35;
        g.add(ledWall);

        makeClickable(ledWall, {
          label: 'AWS Leadership Conference Arena',
          badge: '04 · LEADERSHIP & COMMUNITY',
          title: 'AWS Student Builder Campus Leader',
          summary: 'Led the AWS Student Builder Group at Sri Amaraavathi College of Arts and Science, coordinated a core team, supported student developer engagement, and completed the 300-signup Builder Center target.',
          tags: ['AWS Campus Leader', '300-Signup Target', 'Cloud', 'Cybersecurity'],
          link: 'experience.html',
          linkText: 'Explore Experience Timeline ↗'
        });

        const cloudGroup = new THREE.Group();
        cloudGroup.position.set(4.2, 6.4, -2.5);
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          const n = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), k % 2 ? M.amber : M.electric);
          n.position.set(Math.cos(a) * 3.4, Math.sin(a * 2) * 0.6, Math.sin(a) * 3.4);
          cloudGroup.add(n);
        }
        g.add(cloudGroup);
        animList.push({ obj: cloudGroup, type: 'spinY', speed: 0.32 });
      }

      // -------------------------------------------------------
      // ZONE 05 — ACHIEVEMENTS: PREMIUM INTERACTIVE ACHIEVEMENT MUSEUM (z = -216)
      // -------------------------------------------------------
      {
        const z5 = ZONE_Z[5];
        const x5 = getPathX(z5);
        const g = new THREE.Group();
        g.position.set(x5, 0, z5);
        scene.add(g);

        // Full Enclosed Architectural Exhibition Museum Hall
        const musFloor = new THREE.Mesh(new THREE.BoxGeometry(24, 0.24, 26), M.museumMarble);
        musFloor.position.y = 0.06;
        const goldRunner = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.05, 25.4), M.gold);
        goldRunner.position.y = 0.2;
        const musCeil = new THREE.Mesh(new THREE.BoxGeometry(24.4, 0.35, 26.4), M.navy);
        musCeil.position.y = 7.8;
        g.add(musFloor, goldRunner, musCeil);

        // Architectural Fluted Museum Side Walls + Golden Pilasters + Coffered Ceiling Track Lights
        [-11.8, 11.8].forEach(function (wx) {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 7.6, 26.0), M.charcoal);
          wall.position.set(wx, 3.9, 0);
          const goldDado = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 25.8), M.gold);
          goldDado.position.set(wx, 1.35, 0);
          const goldCrown = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.22, 26.0), M.gold);
          goldCrown.position.set(wx, 7.45, 0);
          g.add(wall, goldDado, goldCrown);

          for (let pz = -10; pz <= 10; pz += 5) {
            const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.62, 7.5, 0.62), M.obsidian);
            pilaster.position.set(wx + (wx < 0 ? 0.2 : -0.2), 3.85, pz);
            g.add(pilaster);
          }
        });

        for (let tz = -8; tz <= 8; tz += 4) {
          const beam = new THREE.Mesh(new THREE.BoxGeometry(23.4, 0.24, 0.28), M.obsidian);
          beam.position.set(0, 7.52, tz);
          const track = new THREE.Mesh(new THREE.BoxGeometry(14.0, 0.08, 0.16), M.goldGlow);
          track.position.set(0, 7.36, tz);
          g.add(beam, track);
        }

        // Overhead Museum Title & Chronological Timeline Banner
        const musBanner = new THREE.Mesh(
          new THREE.PlaneGeometry(11.5, 2.3),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              bgA: '#0b0818',
              bgB: '#261a0a',
              accent: '#ecc039',
              kicker: '05 · ACHIEVEMENT & EXPOSURE MUSEUM',
              title: 'Milestones, Leadership & Exploration',
              subtitle: 'AWS Student Builders · ISRO Educational Visit 2026 · Applied AI & Tech Events'
            })
          })
        );
        musBanner.position.set(0, 5.85, -11.5);
        g.add(musBanner);

        // 5 Factual Illuminated Glass Display Cases + Digital Achievement Screens (zero invented awards!)
        const milestones = [
          {
            x: -6.4, z: 6.5, rotY: 0.45, accent: '#ff9f43',
            badge: 'AWS LEADERSHIP', title: 'AWS Student Builder Campus Leader',
            desc: 'Served as AWS Student Builder Campus Leader and completed the 300-signup Builder Center target while supporting student participation.'
          },
          {
            x: 6.4, z: 6.5, rotY: -0.45, accent: '#38bdf8',
            badge: 'CAMPUS COMMUNITY', title: 'AWS Student Builder Group Leader',
            desc: 'Led the AWS Student Builder Group at Sri Amaraavathi College of Arts and Science, coordinating the core team and sharing builder opportunities.'
          },
          {
            x: -6.4, z: -0.5, rotY: 0.45, accent: '#ecc039',
            badge: 'EDUCATIONAL VISIT · 2026', title: 'ISRO Educational Visit 2026',
            desc: 'Participated in the ISRO Educational Visit 2026, gaining firsthand exposure to space technology, engineering systems, and scientific innovation.'
          },
          {
            x: 6.4, z: -0.5, rotY: -0.45, accent: '#a78bfa',
            badge: 'TECH EXPOSURE', title: 'Student Programmes & Tech Events',
            desc: 'Extended learning beyond coursework through student programmes, technology events, and active developer-community participation.'
          },
          {
            x: 6.4, z: -7.5, rotY: -0.45, accent: '#34d399',
            badge: 'APPLIED PRACTICE', title: 'AI Projects & Cybersecurity Learning',
            desc: 'Built practical prototypes including AI Invoice Audit and Smart Waste Segregation while exploring cloud technologies and cybersecurity.'
          }
        ];

        milestones.forEach(function (m, idx) {
          const station = new THREE.Group();
          station.position.set(m.x, 0, m.z);
          station.rotation.y = m.rotY;
          g.add(station);

          // Premium obsidian & gold museum plinth
          const ped = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.15, 1.4), M.obsidian);
          ped.position.y = 0.58;
          const trim = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.08, 1.52), M.gold);
          trim.position.y = 1.18;

          // Glass exhibition display vitrine enclosing illuminated digital achievement frame
          const vitrine = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.05, 1.25), M.glass);
          vitrine.position.y = 2.75;
          const capTop = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.14, 1.38), M.gold);
          capTop.position.y = 4.32;

          const scrTex = TexGen.createScreenTexture(THREE, {
            accent: m.accent,
            badge: m.badge,
            title: m.title,
            body: m.desc,
            tags: ['Verified Experience', 'Karthikeyan V.']
          });
          const frame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.7, 0.1), [
            M.gold, M.gold, M.gold, M.gold,
            new THREE.MeshBasicMaterial({ map: scrTex }), M.obsidian
          ]);
          frame.position.set(0, 2.72, 0.06);

          station.add(ped, trim, vitrine, capTop, frame);

          makeClickable(frame, {
            label: 'Achievement · ' + m.title,
            badge: '05 · ' + m.badge,
            title: m.title,
            summary: m.desc,
            tags: ['Real Experience', 'Community', 'Learning'],
            link: 'experience.html',
            linkText: 'See My Journey ↗'
          });
        });

        // Museum warm gold & violet spotlights
        const musLightA = new THREE.PointLight(0xffe07d, 2.8, 28, 1.5);
        musLightA.position.set(0, 6.2, 4);
        const musLightB = new THREE.PointLight(0xa78bfa, 2.4, 28, 1.5);
        musLightB.position.set(0, 6.2, -6);
        g.add(musLightA, musLightB);
      }

      // -------------------------------------------------------
      // ZONE 06 — COMPLETE 10-ROOM 3D NOVAA DIGITAL HUB HQ (z = -264)
      // -------------------------------------------------------
      {
        const z6 = ZONE_Z[6];
        const x6 = getPathX(z6);
        const g = new THREE.Group();
        g.position.set(x6, 0, z6);
        scene.add(g);

        // 2-Level Modern Navy & Glass Corporate Shell (30m wide x 32m deep)
        const hqFloor = new THREE.Mesh(new THREE.BoxGeometry(30, 0.28, 32), M.obsidian);
        hqFloor.position.y = 0.08;
        const hqMezzanine = new THREE.Mesh(new THREE.BoxGeometry(10, 0.22, 12), M.navy);
        hqMezzanine.position.set(9.5, 4.4, -8.5);
        const hqRoof = new THREE.Mesh(new THREE.BoxGeometry(30.6, 0.45, 32.6), M.navy);
        hqRoof.position.y = 8.8;
        const hqRoofGold = new THREE.Mesh(new THREE.BoxGeometry(31.0, 0.2, 33.0), M.gold);
        hqRoofGold.position.y = 9.08;
        g.add(hqFloor, hqMezzanine, hqRoof, hqRoofGold);

        // Glass Curtain Exterior Walls & Corner Structural Columns
        [-14.8, 14.8].forEach(function (sx) {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 8.6, 31.6), M.glass);
          wall.position.set(sx, 4.4, 0);
          g.add(wall);
          [-15.4, -5, 5, 15.4].forEach(function (sz) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(0.6, 8.7, 0.6), M.obsidian);
            col.position.set(sx, 4.4, sz);
            g.add(col);
          });
        });

        // Electric blue & violet architectural ceiling light strips
        [-8.5, 0, 8.5].forEach(function (lx, i) {
          const strip = new THREE.Mesh(
            new THREE.BoxGeometry(0.22, 0.1, 28),
            i === 1 ? M.goldGlow : (i === 0 ? M.electric : M.violet)
          );
          strip.position.set(lx, 8.5, 0);
          g.add(strip);
        });

        // 1) NOVAA BRANDED EXTERIOR ENTRANCE + SLIDING GLASS DOORS
        const hqSignTex = TexGen.createSignTexture(THREE, {
          bgA: '#080b16',
          bgB: '#261d09',
          accent: '#ecc039',
          kicker: 'HEADQUARTERS · INNOVATE. AUTOMATE. ELEVATE.',
          title: 'NOVAA DIGITAL HUB',
          subtitle: 'Web · UI/UX Studio · AI Lab · Conference · Founder Suite'
        });
        const hqHeader = new THREE.Mesh(new THREE.BoxGeometry(12.6, 2.5, 0.35), [
          M.obsidian, M.obsidian, M.obsidian, M.obsidian,
          new THREE.MeshBasicMaterial({ map: hqSignTex }), M.obsidian
        ]);
        hqHeader.position.set(0, 7.2, 16.0);
        g.add(hqHeader);

        const hqDoorL = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.2, 0.16), M.glass);
        hqDoorL.position.set(-1.75, 2.7, 15.8);
        const hqDoorR = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5.2, 0.16), M.glass);
        hqDoorR.position.set(1.75, 2.7, 15.8);
        g.add(hqDoorL, hqDoorR);
        slidingDoors.push({ worldZ: z6 + 15.8, leafL: hqDoorL, leafR: hqDoorR, closedOffset: 1.75, openOffset: 4.8 });
        addRoomHotspot(g, 0, 5.5, 16.8, 'exterior');
        addRoomHotspot(g, 0, 3.4, 14.2, 'entrance');

        // 3) RECEPTION DESK (Front Right: x = +7.6, z = +9.4)
        const recDesk = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.15, 1.15), M.navy);
        recDesk.position.set(7.6, 0.68, 9.4);
        recDesk.rotation.y = -0.32;
        const recTop = new THREE.Mesh(new THREE.BoxGeometry(4.75, 0.1, 1.3), M.gold);
        recTop.position.set(7.6, 1.28, 9.4);
        recTop.rotation.y = -0.32;
        const recMonitor = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.56, 0.08), M.electric);
        recMonitor.position.set(7.6, 1.62, 9.35);
        recMonitor.rotation.y = -0.32;
        g.add(recDesk, recTop, recMonitor);
        addRoomHotspot(g, 7.6, 2.7, 9.4, 'reception');

        // 4) VISITOR WAITING LOUNGE (Atrium Front-Right Corner: x = +11.4, z = +12.6)
        const loungeRug = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 4.4), M.charcoal);
        loungeRug.position.set(11.0, 0.24, 12.6);
        const sofa = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.78, 1.05), M.slate);
        sofa.position.set(12.2, 0.56, 12.6);
        sofa.rotation.y = -Math.PI / 2;
        const sofa2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.78, 1.05), M.slate);
        sofa2.position.set(10.6, 0.56, 14.3);
        const coffeeTable = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 1.8), M.glass);
        coffeeTable.position.set(10.4, 0.42, 12.6);
        g.add(loungeRug, sofa, sofa2, coffeeTable);
        addRoomHotspot(g, 11.0, 2.4, 12.8, 'lounge');

        // 3) EMPLOYEE WORKSTATIONS & 4) WEB DEVELOPMENT DEPARTMENT (Left Wing: x = -9.5, z = +10 to +1)
        const webPartition = new THREE.Mesh(new THREE.BoxGeometry(9.2, 4.0, 0.14), M.glass);
        webPartition.position.set(-9.6, 2.1, 0.2);
        g.add(webPartition);

        const chairInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.72, 0.92, 0.72), M.slate, 14);
        const cd = new THREE.Object3D();
        let chIdx = 0;

        [[ -9.5, 9.6 ], [ -9.5, 6.2 ], [ -9.5, 2.8 ]].forEach(function (dp) {
          const desk = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.82, 1.2), M.charcoal);
          desk.position.set(dp[0], 0.5, dp[1]);
          const m1 = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.58, 0.06), M.electric);
          m1.position.set(dp[0] - 0.65, 1.26, dp[1] - 0.25);
          const m2 = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.58, 0.06), M.gold);
          m2.position.set(dp[0] + 0.65, 1.26, dp[1] - 0.25);
          g.add(desk, m1, m2);
          cd.position.set(dp[0], 0.56, dp[1] + 0.95); cd.updateMatrix(); chairInst.setMatrixAt(chIdx++, cd.matrix);
        });

        const webSign = new THREE.Mesh(
          new THREE.PlaneGeometry(5.6, 2.2),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              accent: '#38bdf8',
              kicker: 'DEPARTMENT',
              title: 'Web Development',
              subtitle: 'HTML · CSS · JS · React · Responsive Client Websites'
            })
          })
        );
        webSign.position.set(-14.4, 3.3, 6.2);
        webSign.rotation.y = Math.PI / 2;
        g.add(webSign);
        addRoomHotspot(g, -9.5, 2.7, 9.2, 'workstations');
        addRoomHotspot(g, -9.5, 2.7, 3.2, 'webdev');

        // 5) UI/UX DESIGN STUDIO (Mid-Left Glass Room: x = -9.5, z = -4.5)
        const studioPart = new THREE.Mesh(new THREE.BoxGeometry(9.2, 4.0, 0.14), M.glassViolet);
        studioPart.position.set(-9.6, 2.1, -8.5);
        const studioTable = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.86, 1.6), M.ivory);
        studioTable.position.set(-9.4, 0.52, -4.4);
        const studioWall = new THREE.Mesh(
          new THREE.PlaneGeometry(5.6, 2.2),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              accent: '#a78bfa',
              kicker: 'CREATIVE ROOM',
              title: 'UI/UX Design Studio',
              subtitle: 'Figma · Branding · Visual Identity · Social Media Creatives'
            })
          })
        );
        studioWall.position.set(-14.4, 3.3, -4.4);
        studioWall.rotation.y = Math.PI / 2;
        g.add(studioPart, studioTable, studioWall);
        addRoomHotspot(g, -9.5, 2.7, -4.4, 'studio');

        // 6) AI DEVELOPMENT LABORATORY (Back-Left Violet Pod: x = -9.5, z = -12)
        const aiCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 1), M.violet);
        aiCore.position.set(-9.5, 2.4, -12.0);
        animList.push({ obj: aiCore, type: 'spinY', speed: 0.85 });
        const aiWall = new THREE.Mesh(
          new THREE.PlaneGeometry(5.6, 2.2),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              accent: '#a78bfa',
              kicker: 'AUTOMATION LAB',
              title: 'AI Development Lab',
              subtitle: 'Gemini API · WhatsApp Automation · Applied AI Workflows'
            })
          })
        );
        aiWall.position.set(-14.4, 3.3, -12.0);
        aiWall.rotation.y = Math.PI / 2;
        g.add(aiCore, aiWall);
        addRoomHotspot(g, -9.5, 3.7, -12.0, 'ailab');

        // 7) CONFERENCE & MEETING ROOM (Mid-Right Glass Boardroom: x = +9.2, z = +1.0)
        const confPartA = new THREE.Mesh(new THREE.BoxGeometry(9.4, 4.0, 0.14), M.glass);
        confPartA.position.set(9.6, 2.1, 5.2);
        const confPartB = new THREE.Mesh(new THREE.BoxGeometry(9.4, 4.0, 0.14), M.glass);
        confPartB.position.set(9.6, 2.1, -3.2);
        const confTable = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.85, 2.2), M.obsidian);
        confTable.position.set(9.2, 0.5, 1.0);
        const confTrim = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 2.3), M.gold);
        confTrim.position.set(9.2, 0.94, 1.0);
        for (let c = 0; c < 3; c++) {
          cd.position.set(7.4 + c * 1.8, 0.55, -0.55); cd.updateMatrix(); chairInst.setMatrixAt(chIdx++, cd.matrix);
          cd.position.set(7.4 + c * 1.8, 0.55, 2.55); cd.updateMatrix(); chairInst.setMatrixAt(chIdx++, cd.matrix);
        }
        const confLed = new THREE.Mesh(
          new THREE.PlaneGeometry(5.8, 2.4),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              accent: '#ecc039',
              kicker: 'MEETING ROOM',
              title: 'Strategy & Client Reviews',
              subtitle: 'NOVAA Digital Hub · Conference & Product Planning'
            })
          })
        );
        confLed.position.set(14.4, 3.2, 1.0);
        confLed.rotation.y = -Math.PI / 2;
        g.add(confPartA, confPartB, confTable, confTrim, confLed);
        addRoomHotspot(g, 9.2, 2.8, 1.0, 'conference');

        // 8) FOUNDER / CEO OFFICE (Back-Right Executive Corner Suite: x = +9.5, z = -9.5)
        const founderDesk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.88, 1.5), M.obsidian);
        founderDesk.position.set(9.5, 0.52, -9.8);
        const founderTop = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.08, 1.62), M.gold);
        founderTop.position.set(9.5, 0.98, -9.8);
        const founderScreen = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 0.08), M.electric);
        founderScreen.position.set(9.5, 1.48, -10.1);
        cd.position.set(9.5, 0.58, -11.1); cd.updateMatrix(); chairInst.setMatrixAt(chIdx++, cd.matrix);
        const founderSign = new THREE.Mesh(
          new THREE.PlaneGeometry(5.4, 2.1),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              bgA: '#0b0905',
              bgB: '#2b2009',
              accent: '#ffe07d',
              kicker: 'FOUNDER SUITE',
              title: 'Karthikeyan V.',
              subtitle: 'Founder · NOVAA Digital Hub · Product Vision'
            })
          })
        );
        founderSign.position.set(14.4, 3.2, -9.8);
        founderSign.rotation.y = -Math.PI / 2;
        g.add(founderDesk, founderTop, founderScreen, founderSign);
        addRoomHotspot(g, 9.5, 2.8, -9.8, 'founder');

        // 9) LARGE INTERIOR NOVAA BRANDING SCREEN (Back Center Overhead)
        const brandScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(8.2, 2.8),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              bgA: '#0a0914',
              bgB: '#251a0a',
              accent: '#ecc039',
              kicker: 'NOVAA BRANDING DISPLAY',
              title: 'Innovate. Automate. Elevate.',
              subtitle: 'Building Digital Experiences, Products & Opportunities'
            })
          })
        );
        brandScreen.position.set(0, 6.2, -13.5);
        g.add(brandScreen);
        // Glass partition framing Founder / CEO Private Office
        const founderGlass = new THREE.Mesh(new THREE.BoxGeometry(9.4, 4.0, 0.14), M.glass);
        founderGlass.position.set(9.6, 2.1, -6.2);
        g.add(founderGlass);

        // 10) CREATIVE COLLABORATION SPACE (Center Breakout Lounge: x = 0, z = -4.5)
        const collabPodL = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 1.1), M.violet);
        collabPodL.position.set(-4.2, 0.42, -5.0);
        const collabPodR = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.65, 1.1), M.electric);
        collabPodR.position.set(4.2, 0.42, -5.0);
        g.add(collabPodL, collabPodR);
        addRoomHotspot(g, 4.2, 2.1, -5.0, 'collab');

        // ANIMATED GLASS ELEVATOR SHAFT inside NOVAA HQ!
        const shaft = new THREE.Mesh(new THREE.BoxGeometry(2.4, 8.6, 2.4), M.glass);
        shaft.position.set(-4.4, 4.4, -13.5);
        hqElevator = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.3, 2.0), M.gold);
        hqElevator.position.set(-4.4, 1.4, -13.5);
        g.add(shaft, hqElevator);

        // Finalize remaining chair instances cleanly
        while (chIdx < 14) {
          cd.position.set(0, -50, 0); cd.updateMatrix(); chairInst.setMatrixAt(chIdx++, cd.matrix);
        }
        g.add(chairInst);

        // Decorative environmental NPCs moving through HQ corridors
        if (!isMobile) {
          spawnDecorativeNPC(g, -3.5, 11.0, -3.5, -9.0, 0.26, 0.8);
          spawnDecorativeNPC(g, 3.6, -8.5, 3.6, 9.5, 0.24, 3.1);
        }
      }

      // -------------------------------------------------------
      // ZONE 07 — NOVAA PAGES: DIGITAL PUBLISHING LIBRARY (z = -308)
      // -------------------------------------------------------
      {
        const z7 = ZONE_Z[7];
        const x7 = getPathX(z7);
        const g = new THREE.Group();
        g.position.set(x7, 0, z7);
        scene.add(g);

        const bookCount = 96;
        const bookInst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.82, 0.55), M.gold, bookCount);
        const bd = new THREE.Object3D();
        let bi = 0;

        [-6.5, 6.5].forEach(function (sx) {
          const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.2, 13.5), M.charcoal);
          shelf.position.set(sx, 3.1, 0);
          g.add(shelf);
          for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 12; col++) {
              if (bi >= bookCount) break;
              bd.position.set(sx + (sx < 0 ? 0.55 : -0.55), 1.1 + row * 1.25, -5.5 + col * 1.0);
              bd.updateMatrix();
              bookInst.setMatrixAt(bi++, bd.matrix);
            }
          }
        });
        g.add(bookInst);

        for (let p = 0; p < 5; p++) {
          const page = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.55, 0.04), p % 2 ? M.ivory : M.electric);
          page.position.set((p - 2) * 2.1, 3.4 + (p % 2) * 0.7, -2.5 + Math.sin(p) * 2.4);
          page.rotation.set(0.2, p * 0.4, 0.1);
          g.add(page);
          animList.push({ obj: page, type: 'bob', baseY: page.position.y, amp: 0.25, speed: 1.2, phase: p });
        }

        const pubSign = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.5, 0.22), [
          M.obsidian, M.obsidian, M.obsidian, M.obsidian,
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              accent: '#a78bfa',
              kicker: '07 · DIGITAL PUBLISHING',
              title: 'NOVAA PAGES',
              subtitle: 'AI & Technology Learning Resources · Building Catalogue & Content'
            })
          }),
          M.obsidian
        ]);
        pubSign.position.set(4.4, 3.2, -5.2);
        pubSign.rotation.y = -0.35;
        g.add(pubSign);

        makeClickable(pubSign, {
          label: 'NOVAA PAGES — Digital Publishing',
          badge: '07 · PUBLISHING INITIATIVE',
          title: 'NOVAA PAGES',
          summary: 'Digital publishing initiative focused on AI and technology learning resources. Status: Building the publishing catalogue and content.',
          tags: ['Digital Publishing', 'AI Resources', 'Tech Learning'],
          link: 'business.html',
          linkText: 'Explore NOVAA Initiatives ↗'
        });

        // Interactive 3D Ebook & Digital Reading Display Stations
        const readingStations = [
          {
            x: -4.1, z: 2.2, rotY: 0.45, accent: '#ecc039',
            badge: 'DIGITAL READING STATION', title: 'AI & ML Study Guides',
            body: 'Structured digital learning resources and practical guides in development under NOVAA PAGES.',
            tags: ['AI/ML Guides', 'Digital Reading', 'In Progress']
          },
          {
            x: 4.1, z: 2.2, rotY: -0.45, accent: '#38bdf8',
            badge: 'EBOOK DISPLAY STATION', title: 'Tech Publishing Catalogue',
            body: 'Building an accessible catalogue of technology and coding references for students and builders.',
            tags: ['Ebooks', 'Tech Catalogue', 'NOVAA PAGES']
          }
        ];
        readingStations.forEach(function (rs) {
          const st = new THREE.Group();
          st.position.set(rs.x, 0, rs.z);
          st.rotation.y = rs.rotY;
          const ped = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.9, 1.0), M.obsidian);
          ped.position.y = 0.45;
          const scrTex = TexGen.createScreenTexture(THREE, {
            accent: rs.accent, badge: rs.badge, title: rs.title, body: rs.body, tags: rs.tags
          });
          const scr = new THREE.Mesh(new THREE.BoxGeometry(1.9, 2.35, 0.12), [
            M.obsidian, M.obsidian, M.obsidian, M.obsidian,
            new THREE.MeshBasicMaterial({ map: scrTex }), M.obsidian
          ]);
          scr.position.y = 2.25;
          st.add(ped, scr);
          g.add(st);
          makeClickable(scr, {
            label: 'NOVAA PAGES · ' + rs.title,
            badge: '07 · ' + rs.badge,
            title: rs.title,
            summary: rs.body,
            tags: rs.tags,
            link: 'business.html',
            linkText: 'Explore NOVAA PAGES ↗'
          });
        });
      }

      // -------------------------------------------------------
      // ZONE 08 — NOVAA STUDY: COMPLETE FUTURISTIC DIGITAL LEARNING CAMPUS (z = -348)
      // -------------------------------------------------------
      {
        const z8 = ZONE_Z[8];
        const x8 = getPathX(z8);
        const g = new THREE.Group();
        g.position.set(x8, 0, z8);
        scene.add(g);

        // Enclosed Futuristic Glass & Navy Learning Pavilion (26m wide x 28m deep)
        const campFloor = new THREE.Mesh(new THREE.BoxGeometry(26, 0.24, 28), M.obsidian);
        campFloor.position.y = 0.06;
        const campCeil = new THREE.Mesh(new THREE.BoxGeometry(26.4, 0.35, 28.4), M.navy);
        campCeil.position.y = 8.4;
        const campCeilTrim = new THREE.Mesh(new THREE.BoxGeometry(26.8, 0.16, 28.8), M.gold);
        campCeilTrim.position.y = 8.65;
        g.add(campFloor, campCeil, campCeilTrim);

        // Glass curtain walls with blue, violet & gold lighting accents
        [-12.8, 12.8].forEach(function (wx, i) {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 8.2, 27.6), i === 0 ? M.glass : M.glassViolet);
          wall.position.set(wx, 4.2, 0);
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 26.5), i === 0 ? M.electric : M.violet);
          strip.position.set(wx + (wx < 0 ? 0.2 : -0.2), 7.8, 0);
          g.add(wall, strip);
          for (let mz = -12; mz <= 12; mz += 6) {
            const col = new THREE.Mesh(new THREE.BoxGeometry(0.42, 8.3, 0.42), M.charcoal);
            col.position.set(wx, 4.2, mz);
            g.add(col);
          }
        });

        // Overhead geodesic accent ribs inside the campus
        const dome = new THREE.Mesh(
          new THREE.IcosahedronGeometry(12.2, 1),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.1 })
        );
        dome.position.y = 2.8;
        g.add(dome);

        // A) NOVAA STUDY Branded Entrance Arch (Front: z = +13.6)
        const entL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6.2, 0.6), M.navy);
        entL.position.set(-4.2, 3.1, 13.6);
        const entR = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6.2, 0.6), M.navy);
        entR.position.set(4.2, 3.1, 13.6);
        const entSign = new THREE.Mesh(
          new THREE.BoxGeometry(9.6, 1.9, 0.26),
          [
            M.gold, M.gold, M.gold, M.gold,
            new THREE.MeshBasicMaterial({
              map: TexGen.createSignTexture(THREE, {
                bgA: '#081028',
                bgB: '#1c1442',
                accent: '#ecc039',
                kicker: 'DIGITAL LEARNING CAMPUS · TAMIL & ENGLISH',
                title: 'NOVAA STUDY',
                subtitle: 'Interactive Learning Stations · Digital Library · Clickable Portal'
              })
            }),
            M.obsidian
          ]
        );
        entSign.position.set(0, 6.8, 13.6);
        g.add(entL, entR, entSign);

        // B) Digital Learning Reception Desk (Front-Right: x = +8.0, z = +9.2)
        const recDesk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.05, 1.15), M.navy);
        recDesk.position.set(8.0, 0.62, 9.2);
        recDesk.rotation.y = -0.35;
        const recTop = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.08, 1.25), M.gold);
        recTop.position.set(8.0, 1.18, 9.2);
        recTop.rotation.y = -0.35;
        const recScreen = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.6, 0.08), M.electric);
        recScreen.position.set(8.0, 1.54, 9.15);
        recScreen.rotation.y = -0.35;
        g.add(recDesk, recTop, recScreen);

        // C) Modern Classroom & Computer Workstations (Left Wing: x = -8.4, z = +6 to -4)
        [[ -8.4, 6.4 ], [ -8.4, 2.2 ], [ -8.4, -2.0 ]].forEach(function (pos) {
          const desk = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.82, 1.15), M.labDesk);
          desk.position.set(pos[0], 0.5, pos[1]);
          const m1 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.62, 0.06), M.electric);
          m1.position.set(pos[0] - 0.8, 1.26, pos[1] - 0.25);
          const m2 = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.62, 0.06), M.violet);
          m2.position.set(pos[0] + 0.8, 1.26, pos[1] - 0.25);
          const chair = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.85, 0.7), M.slate);
          chair.position.set(pos[0], 0.55, pos[1] + 0.95);
          g.add(desk, m1, m2, chair);
        });

        // D) Digital Library Wing (Right Wall: x = +10.6, z = +1.5 to -7.5)
        const libShelf = new THREE.Mesh(new THREE.BoxGeometry(1.2, 5.4, 10.5), M.charcoal);
        libShelf.position.set(11.4, 2.8, -3.0);
        g.add(libShelf);
        for (let r = 0; r < 4; r++) {
          const glowStrip = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.14, 9.8), r % 2 === 0 ? M.gold : M.electric);
          glowStrip.position.set(10.75, 1.0 + r * 1.15, -3.0);
          g.add(glowStrip);
        }

        // E) Dedicated Tamil (தமிழ்) & English Learning Section LED Displays
        const tamilLed = new THREE.Mesh(
          new THREE.PlaneGeometry(5.8, 2.4),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              bgA: '#081229', bgB: '#122b4d', accent: '#38bdf8',
              kicker: 'TAMIL LEARNING SECTION',
              title: 'தமிழ் கற்றல் தளம்',
              subtitle: 'Accessible Technology & AI Concepts in Tamil'
            })
          })
        );
        tamilLed.position.set(-12.3, 4.1, 1.5);
        tamilLed.rotation.y = Math.PI / 2;

        const englishLed = new THREE.Mesh(
          new THREE.PlaneGeometry(5.8, 2.4),
          new THREE.MeshBasicMaterial({
            map: TexGen.createSignTexture(THREE, {
              bgA: '#0e0a24', bgB: '#261b4f', accent: '#ecc039',
              kicker: 'ENGLISH LEARNING SECTION',
              title: 'English Study Tracks',
              subtitle: 'Structured Coding, Web & AI Learning Paths'
            })
          })
        );
        englishLed.position.set(12.3, 4.1, 4.2);
        englishLed.rotation.y = -Math.PI / 2;
        g.add(tamilLed, englishLed);

        // F) Interactive 3D Student Learning Resource Panels
        const studyStations = [
          {
            x: -5.4, z: -7.2, rotY: 0.45, accent: '#38bdf8',
            badge: 'LEARNING STATION · TAMIL & ENGLISH', title: 'Bilingual Web Courses',
            body: 'Planned Tamil and English learning modules designed to make practical technology education accessible.',
            tags: ['Tamil', 'English', 'Accessible Learning']
          },
          {
            x: 5.8, z: -7.2, rotY: -0.45, accent: '#ecc039',
            badge: 'DIGITAL LIBRARY', title: 'Open Student Resources',
            body: 'Interactive study library concept supporting structured learning paths, notes, and project practice.',
            tags: ['Digital Library', 'Student Platform', 'Planning']
          }
        ];
        studyStations.forEach(function (stData) {
          const deskGroup = new THREE.Group();
          deskGroup.position.set(stData.x, 0, stData.z);
          deskGroup.rotation.y = stData.rotY;
          const desk = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.84, 1.1), M.navy);
          desk.position.y = 0.42;
          const trim = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.08, 1.18), M.electric);
          trim.position.y = 0.86;
          const monTex = TexGen.createScreenTexture(THREE, {
            accent: stData.accent, badge: stData.badge, title: stData.title, body: stData.body, tags: stData.tags
          });
          const monitor = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.3, 0.12), [
            M.obsidian, M.obsidian, M.obsidian, M.obsidian,
            new THREE.MeshBasicMaterial({ map: monTex }), M.obsidian
          ]);
          monitor.position.set(0, 2.25, -0.18);
          deskGroup.add(desk, trim, monitor);
          g.add(deskGroup);
          makeClickable(monitor, {
            label: 'NOVAA STUDY · ' + stData.title,
            badge: '08 · ' + stData.badge,
            title: stData.title,
            summary: stData.body,
            tags: stData.tags,
            link: 'business.html',
            linkText: 'Explore NOVAA STUDY ↗'
          });
        });

        // G) LARGE CLICKABLE NOVAA STUDY ENERGY PORTAL (opens configured website in new tab!)
        const studyPortal = new THREE.Group();
        studyPortal.position.set(3.8, 3.3, -2.5);
        studyPortal.rotation.y = -0.32;
        g.add(studyPortal);
        studyPortalGroup = studyPortal;

        for (let k = 0; k < 3; k++) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(2.25 + k * 0.42, 0.068, 12, 64),
            k === 0 ? M.gold : (k === 1 ? M.electric : M.violet)
          );
          studyPortal.add(ring);
          animList.push({ obj: ring, type: k % 2 ? 'spinY' : 'spinZ', speed: 0.48 * (k % 2 ? 1 : -1) });
        }

        const pUni = Shaders ? {
          uTime: { value: 0 },
          uInner: { value: new THREE.Color(0xffe07d) },
          uOuter: { value: new THREE.Color(0x38bdf8) }
        } : null;
        if (pUni) portalUniforms.push(pUni);

        const vortexMat = Shaders
          ? new THREE.ShaderMaterial({
              vertexShader: Shaders.portalVertex,
              fragmentShader: Shaders.portalFragment,
              uniforms: pUni,
              transparent: true,
              side: THREE.DoubleSide,
              depthWrite: false
            })
          : new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7, side: THREE.DoubleSide });

        const vortex = new THREE.Mesh(new THREE.CircleGeometry(2.15, 48), vortexMat);
        studyPortal.add(vortex);

        makeClickable(vortex, {
          label: 'Launch NOVAA STUDY Portal',
          action: 'novaaStudyPortal',
          isStudyPortal: true
        });
      }

      // -------------------------------------------------------
      // ZONE 09 — CONTACT HORIZON & REAL TEAM PHOTOGRAPH CIRCULAR FRAME (z = -388)
      // -------------------------------------------------------
      {
        const z9 = ZONE_Z[9];
        const x9 = getPathX(z9);
        const g = new THREE.Group();
        g.position.set(x9, 0, z9);
        scene.add(g);

        const terrace = new THREE.Mesh(new THREE.CylinderGeometry(12.2, 13.0, 0.35, 48), M.obsidian);
        terrace.position.y = 0.08;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(12.0, 0.09, 12, 64), M.gold);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = 0.3;
        g.add(terrace, rim);

        // Architectural perimeter pillars framing the Contact Horizon
        for (let p = 0; p < 6; p++) {
          const ang = -Math.PI * 0.75 + (p / 5) * Math.PI * 1.5;
          if (Math.abs(Math.sin(ang)) < 0.25 && Math.cos(ang) > 0) continue;
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 6.2, 12), M.charcoal);
          col.position.set(Math.sin(ang) * 10.6, 3.1, -Math.cos(ang) * 10.6);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.22, 12), M.gold);
          cap.position.y = 3.15;
          col.add(cap);
          g.add(col);
        }

        // CENTRAL PREMIUM CIRCULAR 3D TEAM PHOTOGRAPH FRAME
        const teamFrameGroup = new THREE.Group();
        teamFrameGroup.position.set(3.8, 3.55, -4.5);
        teamFrameGroup.rotation.y = -0.32;
        g.add(teamFrameGroup);

        // Metallic Gold Outer Ring + Obsidian Inner Bezel + Soft Golden Back Halo
        const goldOuterRing = new THREE.Mesh(new THREE.TorusGeometry(3.38, 0.16, 16, 72), M.gold);
        const innerBezel = new THREE.Mesh(new THREE.TorusGeometry(3.22, 0.06, 12, 64), M.obsidian);
        const backDisc = new THREE.Mesh(new THREE.CircleGeometry(3.26, 64), M.obsidian);
        backDisc.position.z = -0.08;
        const backGlow = new THREE.Mesh(new THREE.TorusGeometry(3.52, 0.05, 10, 64), M.goldGlow);
        backGlow.position.z = -0.1;

        // Rotating Orbital Details around the Circular Team Frame
        const orbRing1 = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.036, 12, 72), M.gold);
        orbRing1.rotation.set(0.32, 0.22, 0);
        const orbRing2 = new THREE.Mesh(new THREE.TorusGeometry(4.18, 0.025, 12, 72), M.electric);
        orbRing2.rotation.set(-0.38, 0.45, 0.18);
        animList.push({ obj: orbRing1, type: 'spinZ', speed: 0.28 });
        animList.push({ obj: orbRing2, type: 'spinY', speed: -0.22 });

        // Real Untouched Team Photograph mapped inside the Circular Display (exact aspect ratio)
        const teamPhotoMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        loadRealPhotoTexture(THREE, teamPhotoMat, 'assets/team-photo.jpg', window.TEAM_PHOTO_DATA_URI, applyTeamCircleUV);
        const teamPhotoDisc = new THREE.Mesh(new THREE.CircleGeometry(3.18, 64), teamPhotoMat);
        teamPhotoDisc.position.z = 0.04;

        // Subtle glass-like inner surface sheen over the photograph
        const glassSheen = new THREE.Mesh(
          new THREE.CircleGeometry(3.2, 64),
          new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.15, roughness: 0.06, transparent: true, opacity: 0.07 })
        );
        glassSheen.position.z = 0.09;

        teamFrameGroup.add(goldOuterRing, innerBezel, backDisc, backGlow, orbRing1, orbRing2, teamPhotoDisc, glassSheen);

        // Subtle animated warm spotlight illuminating the team frame
        const teamSpot = new THREE.PointLight(0xffe49e, 2.8, 18, 1.5);
        teamSpot.position.set(3.8, 5.8, 0.5);
        g.add(teamSpot);

        // Clickable Team Photo -> Opens "THE TEAM BEHIND THE VISION" interactive panel
        makeClickable(teamPhotoDisc, {
          label: 'THE TEAM BEHIND THE VISION',
          badge: '09 · TEAMWORK & COMMUNITY',
          title: 'THE TEAM BEHIND THE VISION',
          image: window.location.protocol === 'file:' ? (window.TEAM_PHOTO_DATA_URI || 'assets/team-photo.jpg') : 'assets/team-photo.jpg',
          imageAlt: 'Original team photograph standing together at AWS Builder Center',
          summary: 'Building NOVAA and growing as student builders is never a solo journey. Behind the projects, community events, and long-term vision is a shared spirit of teamwork, curiosity, and mutual support—learning together, pushing ideas forward, and creating opportunities as a team.',
          tags: ['Teamwork', 'Building NOVAA Together', 'Student Builders'],
          link: 'contact.html',
          linkText: 'Connect With Us ↗'
        });

        const socials = [
          { name: 'Email', info: 'karthikeyanv0069@gmail.com', url: 'mailto:karthikeyanv0069@gmail.com', mat: M.gold },
          { name: 'Phone', info: '+91 90034 31011', url: 'tel:+919003431011', mat: M.emerald },
          { name: 'LinkedIn', info: 'Connect professionally', url: 'https://www.linkedin.com/in/karthi-keyan-a52322372', mat: M.electric },
          { name: 'GitHub', info: 'Explore repositories', url: 'https://github.com/karthikeyan0069', mat: M.ivory },
          { name: 'Instagram', info: '@karthikeyan_builds', url: 'https://www.instagram.com/karthikeyan_builds/', mat: M.violet }
        ];

        socials.forEach(function (soc, idx) {
          const ang = -0.78 + idx * 0.39;
          const bx = 3.8 + Math.sin(ang) * 5.6;
          const bz = -4.5 + Math.cos(ang) * 5.6;
          const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), soc.mat);
          orb.position.set(bx, 1.55 + (idx % 2) * 0.42, bz);
          g.add(orb);
          animList.push({ obj: orb, type: 'spinY', speed: 0.7 });

          makeClickable(orb, {
            label: 'Connect · ' + soc.name,
            badge: '09 · CONTACT PORTAL',
            title: soc.name + ' — ' + soc.info,
            summary: 'Open to meaningful collaborations, freelance projects, internships, student initiatives and conversations with fellow builders.',
            tags: ['Karthikeyan V.', 'NOVAA Digital Hub'],
            link: soc.url,
            linkText: 'Open ' + soc.name + ' ↗',
            external: soc.url.startsWith('http')
          });
        });
      }

      // -------------------------------------------------------
      // CINEMATIC CURVED CAMERA ROUTE THROUGH ALL 10 WORLDS
      // -------------------------------------------------------
      const camPts = [];
      const lookPts = [];
      for (let i = 0; i < ZONE_Z.length; i++) {
        const z = ZONE_Z[i];
        const cx = getPathX(z);
        camPts.push(new THREE.Vector3(cx - 0.85, 2.6 + (i % 2) * 0.35, z + 11.0));
        lookPts.push(new THREE.Vector3(cx + 1.65, 2.35, z - 2.8));
      }
      cameraCurve = new THREE.CatmullRomCurve3(camPts);
      lookCurve = new THREE.CatmullRomCurve3(lookPts);
    } else {
      const group = new THREE.Group();
      group.position.set(isMobile ? 0 : 4.2, 0.8, -3.0);
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.65, 0.25, 90, 14, 2, 3), M.gold);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.04, 12, 64), M.electric);
      ring.rotation.x = 1.1;
      group.add(knot, ring);
      scene.add(group);
      animList.push({ obj: group, type: 'spinY', speed: 0.25 });
      animList.push({ obj: ring, type: 'spinX', speed: 0.35 });
    }

    // ---------------------------------------------------------
    // POINTER RAYCASTER (HOVER TOOLTIP + CLICK TO INSPECT)
    // ---------------------------------------------------------
    let pointerX = 0;
    let pointerY = 0;
    const ndc = new THREE.Vector2(-99, -99);
    const raycaster = new THREE.Raycaster();
    const tooltip = document.getElementById('objectTooltip');
    let hoveredPayload = null;
    let clientX = 0;
    let clientY = 0;

    function onPointerMove(e) {
      clientX = e.clientX;
      clientY = e.clientY;
      pointerX = e.clientX / window.innerWidth - 0.5;
      pointerY = e.clientY / window.innerHeight - 0.5;
      ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
      ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
    }

    function onClick(e) {
      if (!isHome || !interactiveObjects.length) return;
      if (e.target.closest('a, button, input, textarea, label, .copy-card, .hud-controls, .inspector-modal, .world-map-drawer')) return;
      ndc.x = (e.clientX / window.innerWidth) * 2 - 1;
      ndc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, false);
      if (hits.length > 0 && hits[0].distance < 40) {
        const payload = hits[0].object.userData.interactive;
        if (payload && payload.isStudyPortal) {
          studyPortalActivate = 1.0;
        }
        if (payload && typeof onSelectObject === 'function') onSelectObject(payload);
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick);

    // ---------------------------------------------------------
    // RENDER LOOP & LIVING WORLD ANIMATIONS
    // ---------------------------------------------------------
    const cTmpA = new THREE.Color();
    const cTmpB = new THREE.Color();
    const camPos = new THREE.Vector3();
    const lookPos = new THREE.Vector3();

    let smoothProg = 0;
    let prevProg = 0;
    let rafId = 0;
    let paused = false;
    let rcFrame = 0;
    const clock = new THREE.Clock();

    function blendAtmosphere(norm) {
      const s = Math.max(0, Math.min(ZONE_THEMES.length - 1, norm * (ZONE_THEMES.length - 1)));
      const i0 = Math.floor(s);
      const i1 = Math.min(ZONE_THEMES.length - 1, i0 + 1);
      const f = s - i0;
      const a = ZONE_THEMES[i0];
      const b = ZONE_THEMES[i1];

      skyUniforms.uZenith.value.copy(cTmpA.setHex(a.zenith).lerp(cTmpB.setHex(b.zenith), f));
      skyUniforms.uMid.value.copy(cTmpA.setHex(a.mid).lerp(cTmpB.setHex(b.mid), f));
      skyUniforms.uHorizon.value.copy(cTmpA.setHex(a.horizon).lerp(cTmpB.setHex(b.horizon), f));
      scene.fog.color.copy(cTmpA.setHex(a.fog).lerp(cTmpB.setHex(b.fog), f));
      followLightA.color.copy(cTmpA.setHex(a.key).lerp(cTmpB.setHex(b.key), f));
      followLightB.color.copy(cTmpA.setHex(a.accent).lerp(cTmpB.setHex(b.accent), f));
    }

    function tick() {
      if (paused) return;
      rafId = window.requestAnimationFrame(tick);

      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const target = isHome ? (window.portfolioStoryProgress || 0) : (window.subpageScrollProgress || 0);
      const vel = (target - prevProg) * 55;
      prevProg = target;
      smoothProg += (target - smoothProg) * 0.14;

      skyUniforms.uTime.value = t;
      particleUniforms.uTime.value = t;
      particleUniforms.uVelocity.value += (vel - particleUniforms.uVelocity.value) * 0.12;

      for (let i = 0; i < portalUniforms.length; i++) portalUniforms[i].uTime.value = t;

      if (isHome && cameraCurve && lookCurve) {
        const clamped = Math.max(0, Math.min(1, smoothProg));
        cameraCurve.getPoint(clamped, camPos);
        lookCurve.getPoint(clamped, lookPos);

        // Subtle cinematic breathing motion on camera
        const breatheY = Math.sin(t * 0.7) * 0.08;
        camera.position.x += (camPos.x + pointerX * 1.25 - camera.position.x) * 0.085;
        camera.position.y += (camPos.y + breatheY - pointerY * 0.65 - camera.position.y) * 0.085;
        camera.position.z += (camPos.z - camera.position.z) * 0.12;
        camera.lookAt(lookPos.x + pointerX * 0.55, lookPos.y - pointerY * 0.35, lookPos.z);

        followLightA.position.set(camera.position.x + 5, camera.position.y + 4, camera.position.z - 8);
        followLightB.position.set(camera.position.x - 5, camera.position.y + 2, camera.position.z - 12);
        blendAtmosphere(clamped);

        // Sliding Glass Doors
        for (let d = 0; d < slidingDoors.length; d++) {
          const door = slidingDoors[d];
          const dist = Math.abs(camera.position.z - door.worldZ);
          const openAmount = Math.max(0, Math.min(1, 1 - (dist - 4) / 14));
          const targetOffset = door.closedOffset + (door.openOffset - door.closedOffset) * openAmount;
          door.leafL.position.x += (-targetOffset - door.leafL.position.x) * 0.12;
          door.leafR.position.x += (targetOffset - door.leafR.position.x) * 0.12;
        }

        // Animated Glass Elevator inside NOVAA HQ
        if (hqElevator) {
          hqElevator.position.y = 3.8 + Math.sin(t * 0.65) * 2.4;
        }

        // Interactive NOVAA STUDY Portal hover pulse & activation effect
        if (studyPortalGroup) {
          if (studyPortalActivate > 0.01) {
            studyPortalActivate *= 0.92;
            studyPortalGroup.rotation.z += 0.14 * studyPortalActivate;
          }
          const targetScale = 1 + (studyPortalHovered ? 0.09 : 0) + studyPortalActivate * 0.22;
          const s = studyPortalGroup.scale.x + (targetScale - studyPortalGroup.scale.x) * 0.14;
          studyPortalGroup.scale.set(s, s, s);
        }

        // Decorative Environmental NPCs strolling smoothly
        for (let n = 0; n < npcs.length; n++) {
          const p = npcs[n];
          const f = (Math.sin(t * p.speed + p.phase) + 1) * 0.5;
          p.obj.position.x = p.sx + (p.ex - p.sx) * f;
          p.obj.position.z = p.sz + (p.ez - p.sz) * f;
          p.obj.position.y = 0.12 + Math.abs(Math.sin(t * 5.2 + p.phase)) * 0.05;
        }

        // Outdoor Gliding Hover-Shuttles
        for (let v = 0; v < vehicles.length; v++) {
          const vh = vehicles[v];
          vh.z += vh.speed * dt;
          if (vh.z < -410) vh.z = 25;
          if (vh.z > 25) vh.z = -410;
          vh.obj.position.set(getPathX(vh.z) + vh.side * vh.laneOffset, vh.y + Math.sin(t * 1.4 + v) * 0.35, vh.z);
          vh.obj.rotation.y = vh.speed < 0 ? 0 : Math.PI;
        }

        // Raycaster Hover Tooltip
        if (!isMobile && interactiveObjects.length && (++rcFrame % 3 === 0)) {
          raycaster.setFromCamera(ndc, camera);
          const hits = raycaster.intersectObjects(interactiveObjects, false);
          if (hits.length > 0 && hits[0].distance < 38) {
            hoveredPayload = hits[0].object.userData.interactive;
            studyPortalHovered = Boolean(hoveredPayload && hoveredPayload.isStudyPortal);
            document.body.style.cursor = 'pointer';
            if (tooltip && hoveredPayload) {
              tooltip.textContent = hoveredPayload.label + ' · Click';
              tooltip.style.left = clientX + 'px';
              tooltip.style.top = clientY + 'px';
              tooltip.classList.add('visible');
            }
          } else {
            hoveredPayload = null;
            studyPortalHovered = false;
            document.body.style.cursor = '';
            if (tooltip) tooltip.classList.remove('visible');
          }
        }
      } else {
        camera.position.x += (pointerX * 1.1 - camera.position.x) * 0.05;
        camera.position.y += (1.2 - smoothProg * 2.2 - pointerY * 0.7 - camera.position.y) * 0.05;
        camera.position.z = 11 - smoothProg * 3;
        camera.lookAt(0.8, 0.3 - smoothProg * 1.4, -3);
        followLightA.position.set(6, 5, 4);
        followLightB.position.set(-6, -2, 2);
      }

      if (skyDome) skyDome.position.copy(camera.position);

      for (let i = 0; i < animList.length; i++) {
        const a = animList[i];
        if (a.type === 'spinY') a.obj.rotation.y += 0.01 * a.speed;
        else if (a.type === 'spinX') a.obj.rotation.x += 0.01 * a.speed;
        else if (a.type === 'spinZ') a.obj.rotation.z += 0.01 * a.speed;
        else if (a.type === 'bob') a.obj.position.y = a.baseY + Math.sin(t * a.speed + a.phase) * a.amp;
      }

      renderer.render(scene, camera);
    }

    function onVisibility() {
      if (document.hidden) {
        paused = true;
        window.cancelAnimationFrame(rafId);
      } else {
        paused = false;
        clock.getDelta();
        tick();
      }
    }
    document.addEventListener('visibilitychange', onVisibility);

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const nextDpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.25 : 1.75);
      camera.aspect = w / h;
      camera.fov = w < 768 ? 60 : 50;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(nextDpr);
      renderer.setSize(w, h);
      particleUniforms.uPixelRatio.value = nextDpr;
    }
    window.addEventListener('resize', onResize, { passive: true });

    function dispose() {
      paused = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse(function (obj) {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach(function (m) { m.dispose(); });
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    }
    window.addEventListener('pagehide', dispose);

    tick();
    return { dispose };
  }

  return {
    init: init,
    setPortraitFile: setPortraitFile,
    getDepartmentInfo: function (key) { return NOVAA_DEPARTMENTS[key] || null; }
  };
})();
