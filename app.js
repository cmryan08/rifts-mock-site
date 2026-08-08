const CALENDLY_URL = "https://calendly.com/christopher-_-ryan/free-consultation";

const TYPE = {
  simple_blog: { cpu: 0.6, ram: 0.6, storage: 10, pageKB: 300, cache: 0.95, tDefault: 0.2, mMB: 128 },
  news_magazine: { cpu: 1.0, ram: 1.0, storage: 15, pageKB: 500, cache: 0.8, tDefault: 0.2, mMB: 128 },
  portfolio_gallery: { cpu: 0.8, ram: 0.8, storage: 15, pageKB: 800, cache: 0.9, tDefault: 0.2, mMB: 128 },
  media_heavy: { cpu: 1.2, ram: 1.2, storage: 30, pageKB: 1500, cache: 0.7, tDefault: 0.2, mMB: 128 },
  woocommerce: { cpu: 2.0, ram: 2.0, storage: 20, pageKB: 800, cache: 0.6, tDefault: 0.2, mMB: 128 },
  ecommerce_other: { cpu: 1.6, ram: 1.6, storage: 20, pageKB: 700, cache: 0.7, tDefault: 0.2, mMB: 128 },
  membership_community: { cpu: 1.6, ram: 1.6, storage: 20, pageKB: 600, cache: 0.65, tDefault: 0.2, mMB: 128 },
  lms_courses: { cpu: 1.8, ram: 1.8, storage: 25, pageKB: 1000, cache: 0.65, tDefault: 0.2, mMB: 128 },
  multisite_network: { cpu: 1.4, ram: 1.4, storage: 20, pageKB: 500, cache: 0.75, tDefault: 0.2, mMB: 128 },
  custom_other: { cpu: 1.0, ram: 1.0, storage: 15, pageKB: 600, cache: 0.75, tDefault: 0.2, mMB: 128 },
};

// Prices reflect standard / renewal monthly rates (not promotional intro
// pricing, which expires) as of the date below. `visits` is the monthly
// visit cap for visit-metered managed plans (null = not visit-metered).
// `managed` = host runs WordPress, updates & security for you. `tier`:
//   "managed"  — managed WordPress hosting (premium, hands-off)
//   "shared"   — budget shared hosting (cheap, oversubscribed)
//   "vps"      — unmanaged VPS / cloud (cheapest, you run the stack)
const PLANS_UPDATED = "May 2026";

const PLANS = [
  // ── Managed WordPress (what most WP businesses actually pay for) ──
  { provider: "WP Engine", name: "Startup", tier: "managed", managed: true, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 10, transfer: 0.05, visits: 25000, price: 30, notes: "Renews ~$30/mo. 25k visits/mo, then forced upgrade. Overage billed per 1k." },
  { provider: "WP Engine", name: "Professional", tier: "managed", managed: true, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 15, transfer: 0.125, visits: 75000, price: 58, notes: "Renews ~$58/mo. 75k visits/mo cap." },
  { provider: "WP Engine", name: "Growth", tier: "managed", managed: true, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 20, transfer: 0.2, visits: 100000, price: 115, notes: "Renews ~$115/mo. 100k visits/mo cap." },
  { provider: "Kinsta", name: "Starter", tier: "managed", managed: true, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 10, transfer: 0.1, visits: 25000, price: 35, notes: "25k visits/mo, then $1 per extra 1k visits." },
  { provider: "Kinsta", name: "Pro", tier: "managed", managed: true, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 20, transfer: 0.15, visits: 50000, price: 70, notes: "50k visits/mo cap." },
  { provider: "Kinsta", name: "Business 1", tier: "managed", managed: true, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 30, transfer: 0.3, visits: 100000, price: 115, notes: "100k visits/mo cap." },
  { provider: "SiteGround", name: "GrowBig", tier: "managed", managed: true, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 20, transfer: 5, visits: 100000, price: 30, notes: "Renews ~$30/mo (intro ~$5). CPU-second & inode limits apply." },
  { provider: "Rocket.net", name: "Starter", tier: "managed", managed: true, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 10, transfer: 1, visits: 250000, price: 30, notes: "Cloudflare Enterprise CDN included. 250k visits/mo." },
  { provider: "Cloudways", name: "DO 1 GB", tier: "managed", managed: true, vCPU: 1, cpuType: "shared", RAM: 1, SSD: 25, transfer: 1, visits: null, price: 14, notes: "Managed layer on DigitalOcean. Bandwidth & add-ons metered." },
  { provider: "Cloudways", name: "DO 2 GB", tier: "managed", managed: true, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 50, transfer: 2, visits: null, price: 28, notes: "Managed layer on DigitalOcean." },
  { provider: "Cloudways", name: "Vultr HF 2 GB", tier: "managed", managed: true, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 64, transfer: 2, visits: null, price: 41, notes: "High-frequency Vultr, managed by Cloudways." },

  // ── Budget shared hosting ──
  { provider: "Hostinger", name: "Premium", tier: "shared", managed: true, vCPU: 1, cpuType: "shared", RAM: 1, SSD: 100, transfer: 1, visits: 25000, price: 11, notes: "Renews ~$11/mo (intro ~$3). Fair-use CPU limits; ~25k visits comfortable." },
  { provider: "Bluehost", name: "Choice Plus", tier: "shared", managed: true, vCPU: 1, cpuType: "shared", RAM: 1, SSD: 40, transfer: 1, visits: 25000, price: 20, notes: "Renews ~$20/mo (intro ~$5). Performance degrades under load." },

  // ── Unmanaged VPS / cloud (cheapest — you run the stack) ──
  { provider: "Hetzner", name: "CX22", tier: "vps", managed: false, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 40, transfer: 20, visits: null, price: 6, notes: "Unmanaged. You handle setup, updates & security. EU/US regions." },
  { provider: "Hetzner", name: "CX32", tier: "vps", managed: false, vCPU: 4, cpuType: "shared", RAM: 8, SSD: 80, transfer: 20, visits: null, price: 11, notes: "Unmanaged. Exceptional price/perf." },
  { provider: "Hetzner", name: "CX42", tier: "vps", managed: false, vCPU: 8, cpuType: "shared", RAM: 16, SSD: 160, transfer: 20, visits: null, price: 20, notes: "Unmanaged." },
  { provider: "DigitalOcean", name: "Basic 1 GB", tier: "vps", managed: false, vCPU: 1, cpuType: "shared", RAM: 1, SSD: 25, transfer: 1, visits: null, price: 6, notes: "Unmanaged droplet." },
  { provider: "DigitalOcean", name: "Basic 2 GB", tier: "vps", managed: false, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 50, transfer: 2, visits: null, price: 12, notes: "Unmanaged droplet." },
  { provider: "DigitalOcean", name: "Premium 4 GB", tier: "vps", managed: false, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 80, transfer: 4, visits: null, price: 24, notes: "Unmanaged droplet." },
  { provider: "Akamai (Linode)", name: "Linode 2 GB", tier: "vps", managed: false, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 50, transfer: 2, visits: null, price: 12, notes: "Unmanaged." },
  { provider: "Akamai (Linode)", name: "Linode 4 GB", tier: "vps", managed: false, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 80, transfer: 4, visits: null, price: 24, notes: "Unmanaged." },
  { provider: "Akamai (Linode)", name: "Dedicated 4 GB", tier: "vps", managed: false, vCPU: 2, cpuType: "dedicated", RAM: 4, SSD: 80, transfer: 4, visits: null, price: 36, notes: "Unmanaged, dedicated CPU." },
  { provider: "Vultr", name: "High Freq 2 GB", tier: "vps", managed: false, vCPU: 1, cpuType: "shared", RAM: 2, SSD: 64, transfer: 3, visits: null, price: 18, notes: "Unmanaged, high-frequency CPU." },
  { provider: "AWS Lightsail", name: "2 GB", tier: "vps", managed: false, vCPU: 2, cpuType: "shared", RAM: 2, SSD: 60, transfer: 3, visits: null, price: 12, notes: "Unmanaged. Overage $0.09/GB beyond included transfer." },
  { provider: "AWS Lightsail", name: "4 GB", tier: "vps", managed: false, vCPU: 2, cpuType: "shared", RAM: 4, SSD: 80, transfer: 4, visits: null, price: 24, notes: "Unmanaged." },
];

const SITE_TYPE_OPTIONS = [
  { value: "simple_blog", label: "Simple blog or brochure site" },
  { value: "news_magazine", label: "News or magazine site" },
  { value: "portfolio_gallery", label: "Portfolio or photo gallery" },
  { value: "media_heavy", label: "Lots of video or audio" },
  { value: "woocommerce", label: "Online store (WooCommerce)" },
  { value: "ecommerce_other", label: "Online store (something else)" },
  { value: "membership_community", label: "Membership or community site" },
  { value: "lms_courses", label: "Online courses" },
  { value: "multisite_network", label: "Multisite network" },
  { value: "custom_other", label: "Something else" },
];

function initNavigation() {
  const button = document.querySelector(".menu-toggle");
  const links = document.querySelectorAll(".nav-links a, .brand");
  if (!button) return;
  const closeMenu = () => {
    document.body.classList.remove("nav-open");
    button.setAttribute("aria-expanded", "false");
  };
  button.addEventListener("click", () => {
    const open = !document.body.classList.contains("nav-open");
    document.body.classList.toggle("nav-open", open);
    button.setAttribute("aria-expanded", String(open));
  });
  links.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function initFaq() {
  document.querySelectorAll("[data-faq]").forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".faq-item")?.classList.toggle("is-open");
    });
  });
}

async function initModel() {
  const canvas = document.querySelector("#modelCanvas");
  if (!canvas) return;

  const stage = canvas.closest(".model-stage");
  const THREE = await import("three");
  const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
  const { MTLLoader } = await import("three/addons/loaders/MTLLoader.js");
  const { OBJLoader } = await import("three/addons/loaders/OBJLoader.js");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 5000);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableRotate = false;
  controls.enableZoom = false;
  controls.autoRotate = false;
  canvas.style.pointerEvents = "none";

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd5d2cc, 2.9));

  const key = new THREE.DirectionalLight(0xffffff, 4.6);
  key.position.set(80, -110, 130);
  scene.add(key);

  const rim = new THREE.DirectionalLight(0xffffff, 2.2);
  rim.position.set(-90, 80, 80);
  scene.add(rim);

  const charcoal = new THREE.MeshPhysicalMaterial({
    color: 0x2d2d2d,
    roughness: 0.65,
    metalness: 0,
    reflectivity: 0.04,
    clearcoat: 0,
  });

  const steel = new THREE.MeshPhysicalMaterial({
    color: 0xa3a3a3,
    roughness: 0.26,
    metalness: 0.6,
  });

  let modelRoot;
  let modelBaseY = 0;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  }

  function frameModel(root) {
    resize();
    const box = new THREE.Box3().setFromObject(root);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    root.position.sub(center);

    const scale = 122 / Math.max(size.x, size.y, size.z);
    root.scale.multiplyScalar(scale);
    root.rotation.set(0, 2.16, 0);

    let fittedBox = new THREE.Box3().setFromObject(root);
    const fittedCenter = fittedBox.getCenter(new THREE.Vector3());
    root.position.sub(fittedCenter);

    fittedBox = new THREE.Box3().setFromObject(root);
    const sphere = fittedBox.getBoundingSphere(new THREE.Sphere());
    const fov = THREE.MathUtils.degToRad(camera.fov);
    const distance = (sphere.radius / Math.sin(fov / 2)) * 0.98;
    const cameraDirection = new THREE.Vector3(0.04, 0.18, 1).normalize();
    camera.position.copy(cameraDirection.multiplyScalar(distance));
    camera.near = Math.max(0.01, distance / 100);
    camera.far = distance * 100;
    camera.updateProjectionMatrix();

    controls.minDistance = distance * 0.65;
    controls.maxDistance = distance * 1.8;
    controls.target.set(0, 0, 0);
    controls.update();
    modelBaseY = root.position.y;
  }

  function applyFallbackMaterials(root) {
    root.traverse((node) => {
      if (!node.isMesh) return;
      const name = `${node.name} ${node.material?.name || ""}`.toLowerCase();
      node.castShadow = true;
      node.receiveShadow = true;
      if (!node.material || name.includes("abs") || name.includes("plastic")) {
        node.material = charcoal;
      } else if (name.includes("steel") || name.includes("satin") || name.includes("metal")) {
        node.material = steel;
      }
    });
  }

  async function loadModel() {
    const loader = new OBJLoader();
    try {
      const materials = await new MTLLoader().loadAsync("./assets/rifts-web.mtl");
      materials.preload();
      loader.setMaterials(materials);
      modelRoot = await loader.loadAsync("./assets/rifts-web.obj");
    } catch (error) {
      console.warn("Using fallback model material", error);
      modelRoot = await loader.loadAsync("./assets/rifts-web.obj");
      modelRoot.traverse((node) => {
        if (node.isMesh) node.material = charcoal;
      });
    }
    applyFallbackMaterials(modelRoot);
    frameModel(modelRoot);
    scene.add(modelRoot);
    stage?.classList.add("is-loaded");
  }

  function animate() {
    resize();
    if (modelRoot) {
      const bob = Math.sin(performance.now() * 0.0012) * 3.2;
      modelRoot.position.y = modelBaseY + bob;
    }
    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  await loadModel();
  animate();
}

function formatVisitors(count) {
  if (count === 0) return "0";
  if (count < 1000) return String(count);
  if (count < 10000) return `${(count / 1000).toFixed(2)}k`;
  if (count < 1000000) return `${Math.round(count / 1000)}k`;
  return `${(count / 1000000).toFixed(1)}M`;
}

function getVisitorsFromSlider(value) {
  if (value === 0) return 0;
  const maxVisitors = 1000000;
  const midPoint = 50;
  const midVisitors = 10000;
  if (value <= midPoint) {
    const ratio = value / midPoint;
    return Math.round(Math.pow(ratio, 2.2) * midVisitors);
  }
  const ratio = (value - midPoint) / (100 - midPoint);
  return Math.round(midVisitors + Math.pow(ratio, 1.8) * (maxVisitors - midVisitors));
}

function getSliderFromVisitors(visitors) {
  if (visitors === 0) return 0;
  if (visitors >= 1000000) return 100;
  const midVisitors = 10000;
  if (visitors <= midVisitors) {
    return Math.pow(visitors / midVisitors, 1 / 2.2) * 50;
  }
  return 50 + Math.pow((visitors - midVisitors) / (1000000 - midVisitors), 1 / 1.8) * 50;
}

function validateForm(data) {
  const errors = {};
  if (!data.type) errors.type = "Site type is required.";
  if (!data.name) errors.name = "Name is required.";
  if (!data.costNow || Number(data.costNow) <= 0) errors.costNow = "Hosting cost must be positive.";
  if (!data.email) errors.email = "Email is required.";
  else if (!/\S+@\S+\.\S+/.test(data.email)) errors.email = "Invalid email address.";
  if (!data.websiteUrl) errors.websiteUrl = "Website URL is required.";
  else {
    try {
      new URL(data.websiteUrl.startsWith("http") ? data.websiteUrl : `https://${data.websiteUrl}`);
    } catch {
      errors.websiteUrl = "Invalid URL.";
    }
  }
  if (data.hasCurrentSpecs) {
    if (!data.currentSpecs.vCPU || Number(data.currentSpecs.vCPU) <= 0) errors.vCPU = "vCPU is required.";
    if (!data.currentSpecs.RAM || Number(data.currentSpecs.RAM) <= 0) errors.RAM = "RAM is required.";
    if (!data.currentSpecs.SSD || Number(data.currentSpecs.SSD) <= 0) errors.SSD = "SSD is required.";
  }
  return errors;
}

async function evaluateProbe(input) {
  const type = TYPE[input.type];
  const costNowNumber = Number(input.costNow) || 0;
  let probe = {};
  try {
    const response = await fetch(`/api/probe?url=${encodeURIComponent(input.websiteUrl)}`);
    if (response.ok) probe = await response.json();
  } catch {
    probe = {};
  }

  const t = probe.t ?? type.tDefault ?? 0.2;
  const c = probe.c ?? type.cache;
  const mMB = probe.mMB ?? type.mMB ?? 128;
  const pageK = probe.pageKB ?? type.pageKB;

  // Sizing constants — see README estimator notes.
  // These are deliberately LEAN but defensible: a properly cached WordPress
  // site genuinely runs on modest hardware. Leaning lean (rather than padding)
  // means the cheapest adequate plan we recommend is honestly cheap, which
  // surfaces real overpayment instead of hiding it behind inflated specs.
  const WORKERS_PER_VCPU = 4;        // 4 PHP-FPM workers per core (conservative, safe)
  const OS_BASE_RAM_GB = 1.0;        // lean WP stack baseline (OS + MariaDB + nginx)
  const PEAK_HOUR_SHARE = 0.15;      // share of daily traffic in the peak hour
  const WORKER_HEADROOM = 1.3;       // 30% margin over the Little's-Law minimum
  const TB_IN_KB = 1024 * 1024 * 1024; // 1 TB = 1,073,741,824 KB (correct)

  // Concurrency
  const peakRPS = (input.visitors / 30 / 3600) * PEAK_HOUR_SHARE;
  const uncachedRPS = peakRPS * (1 - c);
  const workers = Math.max(1, Math.ceil(uncachedRPS * t * WORKER_HEADROOM));

  // Hardware
  let vCPU = Math.ceil(workers / WORKERS_PER_VCPU);
  let RAM = Math.ceil((workers * mMB) / 1024 + OS_BASE_RAM_GB);
  // Storage tracks content/media (the site-type baseline) plus gentle growth
  // with traffic — not raw visit count, which doesn't consume disk directly.
  let SSD = Math.ceil((type.storage || 10) + input.visitors / 15000);
  // Egress: total bytes served per month. Caching reduces ORIGIN bandwidth, not total.
  // For a no-CDN site, all traffic is origin. For Cloudflare-fronted (c≈0.85), origin
  // bandwidth ≈ visitors × pageKB × (1 - c). Use total visitor-weighted bytes as the
  // conservative upper bound — that's what hosting plans actually meter.
  let XFER = Math.ceil((input.visitors * pageK) / TB_IN_KB);

  const specVCPU = Number(input.currentSpecs.vCPU) || 0;
  const specRAM = Number(input.currentSpecs.RAM) || 0;
  const specSSD = Number(input.currentSpecs.SSD) || 0;

  if (input.hasCurrentSpecs && specVCPU > 0 && specRAM > 0) {
    vCPU = Math.max(vCPU, Math.max(1, Math.round(specVCPU * 0.8)));
    RAM = Math.max(RAM, Math.max(1, Math.round(specRAM * 0.8)));
    if (specSSD > 0) SSD = Math.max(SSD, Math.round(specSSD * 0.8));
  }

  const candidates = PLANS.filter((plan) => (
    plan.vCPU >= vCPU
    && plan.RAM >= RAM
    && plan.SSD >= SSD
    && (plan.transfer >= XFER || plan.transfer === 0)
    // Visit-metered managed plans force an upgrade once you exceed the cap,
    // so a plan whose cap is below the user's traffic isn't a real fit.
    && (plan.visits == null || input.visitors <= plan.visits)
  ));
  // Dedicated CPU is materially more expensive — only push users there when
  // workload genuinely needs guaranteed core performance. Loosened thresholds
  // keep small/medium sites on cheaper shared plans.
  const needsDedicated = workers >= 4 || uncachedRPS > 0.15;
  let planList = candidates.length ? candidates : PLANS;
  if (needsDedicated) {
    const dedicated = planList.filter((plan) => plan.cpuType === "dedicated");
    if (dedicated.length) planList = dedicated;
  }

  let plan;
  if (input.hasCurrentSpecs && specVCPU > 0 && specRAM > 0) {
    plan = planList.map((candidate) => {
      const cpuDiff = Math.abs(candidate.vCPU - specVCPU) / Math.max(candidate.vCPU, specVCPU);
      const ramDiff = Math.abs(candidate.RAM - specRAM) / Math.max(candidate.RAM, specRAM);
      const ssdDiff = specSSD > 0 ? Math.abs(candidate.SSD - specSSD) / Math.max(candidate.SSD, specSSD) : 0;
      const specsSimilarity = (cpuDiff + ramDiff + ssdDiff) / (specSSD > 0 ? 3 : 2);
      const priceFactor = candidate.price / 100;
      return { plan: candidate, score: specsSimilarity * 0.7 + priceFactor * 0.3 };
    }).sort((a, b) => a.score - b.score)[0]?.plan;
  } else {
    plan = [...planList].sort((a, b) => a.price - b.price)[0];
  }

  plan = plan ?? PLANS[PLANS.length - 1];
  const overpay = Math.max(0, costNowNumber - plan.price);
  const savings10yr = overpay * 12 * 10;
  // Total cost of ownership of CONTINUING to rent at the current bill.
  // This is what the customer keeps paying if nothing changes — honest,
  // because it uses their own stated monthly cost.
  const currentSpend = {
    yr1: costNowNumber * 12,
    yr3: costNowNumber * 36,
    yr5: costNowNumber * 60,
    yr10: costNowNumber * 120,
  };
  // Expose the math so the result UI can show "how we calculated"
  const breakdown = {
    visitors: input.visitors,
    siteType: input.type,
    t,
    c,
    mMB,
    pageK,
    peakRPS,
    uncachedRPS,
    workers,
    needsDedicated,
    probeFallback: !!probe.fallback,
    cloudflare: !!probe.cloudflare,
  };
  return { vCPU, RAM, SSD, XFER, plan, overpay, savings10yr, currentSpend, costNow: costNowNumber, breakdown };
}

function orderedPlans(results) {
  const enhanced = [...PLANS];
  const cheapest = PLANS.reduce((min, plan) => (plan.price < min.price ? plan : min), PLANS[0]);
  const mark1 = {
    provider: "Rifts",
    name: "Mark 1",
    tier: "hardware",
    managed: true,
    vCPU: 4,
    cpuType: "dedicated",
    RAM: 16,
    SSD: 200,
    transfer: 0,
    visits: null,
    price: 0,
    isHardware: true,
    notes: "One-time purchase. No monthly fee, no visit caps, no bandwidth bills.",
  };
  enhanced.splice(enhanced.indexOf(cheapest) + 1, 0, mark1);

  const markIndex = enhanced.findIndex((plan) => plan.isHardware);
  const markPlan = enhanced.splice(markIndex, 1)[0];
  const recommendedIndex = enhanced.findIndex((plan) => (
    plan.provider === results.plan.provider && plan.name === results.plan.name
  ));
  if (recommendedIndex > -1) {
    enhanced.unshift(enhanced.splice(recommendedIndex, 1)[0]);
  }
  enhanced.splice(1, 0, markPlan);
  return enhanced;
}

function renderPlanCard(plan, results) {
  const recommended = !plan.isHardware && plan.provider === results.plan.provider && plan.name === results.plan.name;
  const price = plan.isHardware
    ? `$<span class="blurred-price">XXX</span><span class="price-suffix"> one time</span>`
    : `<span class="price-amount">$${plan.price}</span><span class="price-suffix">/mo</span>`;
  const cpuTypeLabel = plan.cpuType;
  const tooltip = `
    <span class="cpu-info" tabindex="0" aria-label="CPU type explainer">
      <span class="cpu-info-mark" aria-hidden="true">i</span>
      <span class="cpu-tooltip" role="tooltip">
        <strong>Dedicated</strong> CPUs guarantee 100% of the core to your workload.
        <strong>Shared</strong> CPUs are split across other tenants and can throttle under load.
      </span>
    </span>`;

  // Transfer-overage detection. Plans with transfer===0 either bill egress
  // separately (GCP, Azure) or are hardware (unlimited LAN). Distinguish those.
  let transferLine;
  if (plan.isHardware) {
    transferLine = `<span>Unlimited transfer</span>`;
  } else if (plan.transfer === 0) {
    transferLine = `<span class="transfer-meter">Transfer billed separately</span>`;
  } else if (results.XFER > plan.transfer) {
    transferLine = `<span class="transfer-meter is-over" title="Estimated ${results.XFER} TB/mo exceeds the ${plan.transfer} TB included transfer">${plan.transfer} TB transfer · est. ${results.XFER} TB ⚠</span>`;
  } else {
    transferLine = `<span>${plan.transfer} TB transfer</span>`;
  }

  // Management tag — honest framing of the real tradeoff:
  // managed = hands-off but you rent forever; unmanaged = cheap but DIY;
  // hardware = managed-style convenience that you own outright.
  let mgmtTag = "";
  if (plan.isHardware) mgmtTag = `<span class="mgmt-tag is-own">You own it</span>`;
  else if (plan.managed) mgmtTag = `<span class="mgmt-tag is-managed">Managed · you rent</span>`;
  else mgmtTag = `<span class="mgmt-tag is-unmanaged">Unmanaged · DIY</span>`;

  // Visit cap line for visit-metered plans.
  const visitsLine = plan.visits
    ? `<span class="plan-visits">${(plan.visits / 1000).toLocaleString()}k visits/mo cap</span>`
    : (plan.isHardware ? `<span class="plan-visits">No visit cap</span>` : "");

  return `
    <article class="plan-card ${recommended ? "is-recommended" : ""} ${plan.isHardware ? "is-hardware" : ""}">
      ${plan.isHardware ? `<span class="badge animate-badge">Own for Less</span>` : ""}
      ${recommended ? `<span class="badge badge-recommended">Recommended</span>` : ""}
      <div class="plan-provider">${plan.provider}</div>
      <h3>${plan.name}</h3>
      ${mgmtTag}
      <div class="plan-price">${price}</div>
      <div class="plan-specs">
        <span class="cpu-spec">${plan.vCPU} vCPU (${cpuTypeLabel})${tooltip}</span>
        <span>${plan.RAM} GB RAM${plan.isHardware ? " (1-16 GB range)" : ""}</span>
        <span>${plan.SSD} GB SSD</span>
        ${transferLine}
        ${visitsLine}
      </div>
      ${plan.notes ? `<p class="plan-note">${plan.notes}</p>` : ""}
    </article>
  `;
}

function initCalculator() {
  const form = document.querySelector("#hostingCalculator");
  if (!form) return;

  const siteType = document.querySelector("#siteType");
  const visitorsRange = document.querySelector("#visitorsRange");
  const visitorLabel = document.querySelector("#visitorLabel");
  const costNow = document.querySelector("#costNow");
  const costLabel = document.querySelector("#costLabel");
  const leadEmail = document.querySelector("#leadEmail");
  const gdprRow = document.querySelector("#gdprRow");
  const hasCurrentSpecs = document.querySelector("#hasCurrentSpecs");
  const specFields = document.querySelector("#specFields");
  const probeStatus = document.querySelector("#probeStatus");
  const analyzeButton = document.querySelector("#analyzeButton");

  SITE_TYPE_OPTIONS.forEach((option) => {
    const item = document.createElement("option");
    item.value = option.value;
    item.textContent = option.label;
    siteType.append(item);
  });

  function currentData() {
    return {
      type: siteType.value,
      visitors: getVisitorsFromSlider(Number(visitorsRange.value)),
      costNow: costNow.value,
      websiteUrl: document.querySelector("#websiteUrl").value.trim(),
      name: document.querySelector("#leadName").value.trim(),
      email: leadEmail.value.trim(),
      gdprConsent: document.querySelector("#gdprConsent").checked,
      hasCurrentSpecs: hasCurrentSpecs.checked,
      currentSpecs: {
        vCPU: document.querySelector("#currentVCPU").value,
        RAM: document.querySelector("#currentRAM").value,
        SSD: document.querySelector("#currentSSD").value,
      },
    };
  }

  function updateLabels() {
    visitorLabel.textContent = formatVisitors(getVisitorsFromSlider(Number(visitorsRange.value)));
    costLabel.textContent = `$${costNow.value || 0}/mo`;
    gdprRow.hidden = !leadEmail.value.trim();
    specFields.hidden = !hasCurrentSpecs.checked;
  }

  function showErrors(errors) {
    document.querySelectorAll("[data-error-for]").forEach((node) => {
      node.textContent = errors[node.dataset.errorFor] || "";
    });
  }

  function renderResults(data, results) {
    const resultsBox = document.querySelector("#results");
    const headline = document.querySelector("#resultHeadline");
    const specRows = document.querySelector("#specRows");
    const plansGrid = document.querySelector("#plansGrid");

    const planName = `${results.plan.provider} ${results.plan.name}`;
    headline.innerHTML = results.overpay > 0
      ? `<h2>You're overpaying by <strong>$${results.overpay.toFixed(0)}/mo</strong>. The same power costs <strong>$${results.plan.price}/mo</strong> at <span class="result-pill">${planName}</span>.</h2><p>That's <strong>$${results.savings10yr.toLocaleString()}</strong> you'd keep over 10 years — just by switching hosts.</p>`
      : `<h2>Your plan is already lean. The closest match we found is <span class="result-pill">${planName}</span> at <strong>$${results.plan.price}/mo</strong>.</h2>`;

    // Rent-vs-own TCO. Uses the customer's OWN stated monthly bill, so it's
    // honest: this is literally what they keep paying if nothing changes.
    const cs = results.currentSpend || {};

    // ── OWN-IT HERO ── the headline incentive: stop renting, buy once.
    // This is the centerpiece of the result, not a footnote.
    const rentCompare = results.costNow > 0 ? `
        <div class="oi-compare">
          <div class="oi-side oi-rent">
            <span class="oi-label">Keep renting</span>
            <span class="oi-fig">$${results.costNow.toLocaleString()}<small>/mo</small></span>
            <span class="oi-sub">$${Math.round(cs.yr5).toLocaleString()} over 5 years, and it never stops</span>
          </div>
          <div class="oi-vs">vs</div>
          <div class="oi-side oi-own">
            <span class="oi-label">Own a Mark 1</span>
            <span class="oi-fig">$0<small>/mo</small></span>
            <span class="oi-sub">Pay once. It's yours.</span>
          </div>
        </div>` : "";

    const ownItBlock = `
      <div class="own-it">
        <div class="own-it-copy">
          <span class="own-it-eyebrow">Or stop paying rent entirely</span>
          <h3>Switching hosts saves you money. Owning one ends the bill.</h3>
          <p>Every plan above bills you again next month, forever. A <strong>Rifts Mark 1</strong> is a one-time purchase you own outright: no monthly fee, no visitor caps, no bandwidth overages, no renewal hikes.</p>
          ${rentCompare}
          <a class="own-it-cta" href="https://calendly.com/christopher-_-ryan/cut-your-hosting-costs-strategy-call" target="_blank" rel="noopener noreferrer">See what a Mark 1 costs <span class="arrow">→</span></a>
        </div>
        <div class="own-it-visual" aria-hidden="true">
          <img src="./assets/rifts-box.png" alt="" />
          <span class="own-it-tag">Own for less</span>
        </div>
      </div>`;

    // Supporting detail: the full multi-year renting projection.
    const tcoBlock = results.costNow > 0 ? `
      <div class="tco">
        <div class="tco-head">
          <span>Keep paying $${results.costNow.toLocaleString()}/mo and here's what it costs you…</span>
        </div>
        <div class="tco-grid">
          <div><span>1 year</span><strong>$${Math.round(cs.yr1).toLocaleString()}</strong></div>
          <div><span>3 years</span><strong>$${Math.round(cs.yr3).toLocaleString()}</strong></div>
          <div><span>5 years</span><strong>$${Math.round(cs.yr5).toLocaleString()}</strong></div>
          <div><span>10 years</span><strong>$${Math.round(cs.yr10).toLocaleString()}</strong></div>
        </div>
      </div>
    ` : "";

    // Transparency: show the math we used.
    const b = results.breakdown || {};
    const probeNote = b.probeFallback
      ? `<span class="hint-pill">Defaults used (probe unavailable)</span>`
      : b.cloudflare
        ? `<span class="hint-pill">Cloudflare detected → cache 85%</span>`
        : `<span class="hint-pill">Live probe</span>`;
    const cpuClass = b.needsDedicated ? "Dedicated CPU recommended" : "Shared CPU is fine";

    headline.insertAdjacentHTML("beforeend", `
      ${ownItBlock}
      ${tcoBlock}
      <details class="calc-breakdown">
        <summary>How we calculated this ${probeNote}</summary>
        <div class="bd-grid">
          <div><span>Peak-hour RPS</span><strong>${b.peakRPS ? b.peakRPS.toFixed(3) : "—"} req/s</strong></div>
          <div><span>Uncached RPS hitting PHP</span><strong>${b.uncachedRPS ? b.uncachedRPS.toFixed(3) : "—"} req/s</strong></div>
          <div><span>PHP workers needed</span><strong>${b.workers}</strong></div>
          <div><span>Avg backend time / req</span><strong>${b.t} s</strong></div>
          <div><span>Cache hit ratio</span><strong>${Math.round(b.c * 100)}%</strong></div>
          <div><span>RAM per worker</span><strong>${b.mMB} MB</strong></div>
          <div><span>Avg page size</span><strong>${b.pageK} KB</strong></div>
          <div><span>CPU class</span><strong>${cpuClass}</strong></div>
        </div>
        <p class="bd-note">
          Workers = ceil(uncached_RPS × backend_time × 1.3) · vCPU = ceil(workers / 4) · RAM = ceil(workers × MB / 1024 + 1 GB OS) · Transfer = visitors × page_KB / 1 TB.
          Assumes 15% of daily traffic falls in the peak hour and 30% headroom on workers. Sizing leans conservative; measured load can differ.
        </p>
      </details>
    `);

    specRows.innerHTML = `
      <tr><td>vCPU</td><td>${results.vCPU}</td><td>${data.hasCurrentSpecs && data.currentSpecs.vCPU ? data.currentSpecs.vCPU : "unknown"}</td></tr>
      <tr><td>RAM</td><td>${results.RAM} GB</td><td>${data.hasCurrentSpecs && data.currentSpecs.RAM ? `${data.currentSpecs.RAM} GB` : "unknown"}</td></tr>
      <tr><td>SSD</td><td>${results.SSD} GB</td><td>${data.hasCurrentSpecs && data.currentSpecs.SSD ? `${data.currentSpecs.SSD} GB` : "unknown"}</td></tr>
      <tr><td>Transfer</td><td>${results.XFER} TB/mo</td><td>unknown</td></tr>
      <tr><td>Cost</td><td><strong>$${results.plan.price}</strong></td><td>$${Number(data.costNow) || 0}</td></tr>
    `;

    const allPlans = orderedPlans(results);
    const PAGE_SIZE = 6;
    const pagination = document.querySelector("#plansPagination");
    const totalPages = Math.max(1, Math.ceil(allPlans.length / PAGE_SIZE));
    let currentPage = 0;

    function renderPlanPage() {
      const start = currentPage * PAGE_SIZE;
      const slice = allPlans.slice(start, start + PAGE_SIZE);
      plansGrid.innerHTML = slice.map((plan) => renderPlanCard(plan, results)).join("");
      if (pagination) {
        const info = pagination.querySelector("[data-page-info]");
        const prev = pagination.querySelector("[data-page-prev]");
        const next = pagination.querySelector("[data-page-next]");
        if (info) info.textContent = `${currentPage + 1} / ${totalPages}`;
        if (prev) prev.disabled = currentPage === 0;
        if (next) next.disabled = currentPage >= totalPages - 1;
        pagination.hidden = totalPages <= 1;
      }
    }

    if (pagination) {
      const prev = pagination.querySelector("[data-page-prev]");
      const next = pagination.querySelector("[data-page-next]");
      if (prev) prev.onclick = () => { if (currentPage > 0) { currentPage--; renderPlanPage(); } };
      if (next) next.onclick = () => { if (currentPage < totalPages - 1) { currentPage++; renderPlanPage(); } };
    }

    renderPlanPage();

    // Price-freshness note under the "Available plans" heading (after the
    // plain-language intro line if present).
    const plansWrap = plansGrid.closest(".plans-wrap");
    if (plansWrap && !plansWrap.querySelector(".plans-freshness")) {
      const anchor = plansWrap.querySelector(".wrap-intro") || plansWrap.querySelector("h2");
      const note = document.createElement("p");
      note.className = "plans-freshness";
      note.innerHTML = `Standard / renewal rates as of <strong>${PLANS_UPDATED}</strong> — not promotional intro pricing. Managed plans show their visit caps; unmanaged VPS plans are cheaper but you run the stack yourself.`;
      if (anchor) anchor.insertAdjacentElement("afterend", note);
    }

    resultsBox.hidden = false;
    resultsBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  [visitorsRange, costNow, leadEmail, hasCurrentSpecs].forEach((node) => {
    node.addEventListener("input", updateLabels);
    node.addEventListener("change", updateLabels);
  });

  // Live validation — show errors only after the user has interacted with a
  // field (touched), so the form doesn't yell at someone the moment it loads.
  const touched = new Set();
  const FIELD_KEYS = ["type", "costNow", "websiteUrl", "name", "email", "vCPU", "RAM", "SSD"];
  function liveValidate() {
    const data = currentData();
    const errors = validateForm(data);
    const filtered = {};
    for (const key of FIELD_KEYS) {
      if (touched.has(key) && errors[key]) filtered[key] = errors[key];
    }
    showErrors(filtered);
  }
  function markTouched(key) { touched.add(key); liveValidate(); }
  const liveBindings = {
    siteType: "type",
    costNow: "costNow",
    websiteUrl: "websiteUrl",
    leadName: "name",
    leadEmail: "email",
    currentVCPU: "vCPU",
    currentRAM: "RAM",
    currentSSD: "SSD",
  };
  for (const [id, key] of Object.entries(liveBindings)) {
    const node = document.querySelector(`#${id}`);
    if (!node) continue;
    node.addEventListener("blur", () => markTouched(key));
    node.addEventListener("input", () => { if (touched.has(key)) liveValidate(); });
    if (node.tagName === "SELECT") node.addEventListener("change", () => markTouched(key));
  }
  hasCurrentSpecs.addEventListener("change", () => {
    if (!hasCurrentSpecs.checked) {
      touched.delete("vCPU"); touched.delete("RAM"); touched.delete("SSD");
    }
    liveValidate();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = currentData();
    const errors = validateForm(data);
    showErrors(errors);
    if (Object.keys(errors).length) return;

    probeStatus.hidden = false;
    analyzeButton.disabled = true;
    try {
      await fetch("/api/submission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      // The calculator should still work if local submission storage is unavailable.
    }
    const results = await evaluateProbe(data);
    renderResults(data, results);
    probeStatus.hidden = true;
    analyzeButton.disabled = false;
  });

  visitorsRange.value = String(Math.round(getSliderFromVisitors(10000)));
  updateLabels();
}

function initContact() {
  const form = document.querySelector("#contactForm");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#contactEmail").value.trim();
    const message = document.querySelector("#contactMessage").value.trim();
    const status = document.querySelector("#contactStatus");
    if (!email || !message) {
      status.textContent = "Add your email and message first.";
      return;
    }
    status.innerHTML = `Message ready. Email <a href="mailto:hello@rifts.cloud">hello@rifts.cloud</a> or book a call for the fastest reply.`;
  });
}

initNavigation();
initFaq();
initCalculator();
initContact();
initModel().catch((error) => {
  console.error(error);
});
