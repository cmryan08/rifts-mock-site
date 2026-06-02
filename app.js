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

const PLANS = [
  { provider: "AWS Lightsail", name: "Linux/Unix 1 GB", vCPU: 2, cpuType: "shared", cpuDetail: "burstable", RAM: 1, SSD: 40, transfer: 2, price: 7 },
  { provider: "AWS Lightsail", name: "Linux/Unix 2 GB", vCPU: 2, cpuType: "shared", cpuDetail: "burst", RAM: 2, SSD: 60, transfer: 3, price: 12 },
  { provider: "AWS Lightsail", name: "Linux/Unix 4 GB", vCPU: 2, cpuType: "shared", RAM: 4, SSD: 80, transfer: 4, price: 24 },
  { provider: "AWS Lightsail", name: "Linux/Unix 8 GB", vCPU: 2, cpuType: "shared", RAM: 8, SSD: 160, transfer: 5, price: 44 },
  { provider: "DigitalOcean (Basic)", name: "2 GB", vCPU: 1, cpuType: "shared", RAM: 2, SSD: 50, transfer: 2, price: 12 },
  { provider: "DigitalOcean (Basic)", name: "4 GB", vCPU: 2, cpuType: "shared", RAM: 4, SSD: 80, transfer: 4, price: 24 },
  { provider: "DigitalOcean (CPU-Optimized)", name: "c-2 vCPU/4 GB", vCPU: 2, cpuType: "dedicated", RAM: 4, SSD: 25, transfer: 4, price: 42 },
  { provider: "Linode (Shared CPU)", name: "Linode 2 GB", vCPU: 1, cpuType: "shared", RAM: 2, SSD: 50, transfer: 2, price: 12 },
  { provider: "Linode (Shared CPU)", name: "Linode 4 GB", vCPU: 2, cpuType: "shared", RAM: 4, SSD: 80, transfer: 4, price: 24 },
  { provider: "Linode (Dedicated CPU)", name: "Dedicated 4 GB", vCPU: 2, cpuType: "dedicated", RAM: 4, SSD: 80, transfer: 4, price: 36 },
  { provider: "Linode (Dedicated CPU)", name: "Dedicated 8 GB", vCPU: 4, cpuType: "dedicated", RAM: 8, SSD: 160, transfer: 5, price: 72 },
  { provider: "Vultr", name: "VC2 2 GB", vCPU: 1, cpuType: "shared", RAM: 2, SSD: 55, transfer: 2, price: 10 },
  { provider: "Google Cloud", name: "e2-small", vCPU: 0.5, cpuType: "shared", cpuDetail: "burst", RAM: 2, SSD: 10, transfer: 0, price: 12.23, notes: "Storage and transfer billed separately." },
  { provider: "Google Cloud", name: "e2-medium", vCPU: 1, cpuType: "shared", cpuDetail: "burst", RAM: 4, SSD: 10, transfer: 0, price: 24.46, notes: "Storage and transfer billed separately." },
  { provider: "Google Cloud", name: "e2-standard-2", vCPU: 2, cpuType: "shared", RAM: 8, SSD: 10, transfer: 0, price: 48.91, notes: "Storage and transfer billed separately." },
  { provider: "Microsoft Azure", name: "Basic B1", vCPU: 1, cpuType: "shared PaaS", RAM: 1.75, SSD: 10, transfer: 0, price: 13.14, notes: "Transfer billed separately." },
  { provider: "Microsoft Azure", name: "Basic B2", vCPU: 2, cpuType: "shared PaaS", RAM: 3.5, SSD: 10, transfer: 0, price: 25.55, notes: "Transfer billed separately." },
];

const SITE_TYPE_OPTIONS = [
  { value: "simple_blog", label: "Simple Blog / Brochure" },
  { value: "news_magazine", label: "News / Magazine Site" },
  { value: "portfolio_gallery", label: "Portfolio / Showcase" },
  { value: "media_heavy", label: "Media-Heavy (Podcast / Video)" },
  { value: "woocommerce", label: "WooCommerce Store" },
  { value: "ecommerce_other", label: "Other E-commerce Plugin (EDD, Shopify Buy Button)" },
  { value: "membership_community", label: "Membership / Community" },
  { value: "lms_courses", label: "LMS / Online Courses" },
  { value: "multisite_network", label: "Multisite Network" },
  { value: "custom_other", label: "Custom / Other" },
];

function initNavigation() {
  const button = document.querySelector(".menu-toggle");
  if (!button) return;
  button.addEventListener("click", () => {
    const open = !document.body.classList.contains("nav-open");
    document.body.classList.toggle("nav-open", open);
    button.setAttribute("aria-expanded", String(open));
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

  const status = document.querySelector("#modelStatus");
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
    if (status) status.textContent = "Rifts enclosure loaded";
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

  // Sizing constants — see README estimator notes
  const WORKERS_PER_VCPU = 4;        // safer than 5 on ARM/edge; still OK on x86
  const OS_BASE_RAM_GB = 1.5;        // OS + MySQL + Redis + nginx baseline
  const PEAK_HOUR_SHARE = 0.15;      // share of daily traffic in peak hour
  const WORKER_HEADROOM = 1.5;       // 50% margin over Little's-Law minimum
  const TB_IN_KB = 1024 * 1024 * 1024; // 1 TB = 1,073,741,824 KB (correct)

  // Concurrency
  const peakRPS = (input.visitors / 30 / 3600) * PEAK_HOUR_SHARE;
  const uncachedRPS = peakRPS * (1 - c);
  const workers = Math.max(1, Math.ceil(uncachedRPS * t * WORKER_HEADROOM));

  // Hardware
  let vCPU = Math.ceil(workers / WORKERS_PER_VCPU);
  let RAM = Math.ceil((workers * mMB) / 1024 + OS_BASE_RAM_GB);
  let SSD = Math.ceil(10 + input.visitors / 6000);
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
  return { vCPU, RAM, SSD, XFER, plan, overpay, savings10yr, breakdown };
}

function orderedPlans(results) {
  const enhanced = [...PLANS];
  const cheapest = PLANS.reduce((min, plan) => (plan.price < min.price ? plan : min), PLANS[0]);
  const mark1 = {
    provider: "Rifts",
    name: "Mark 1",
    vCPU: 4,
    cpuType: "dedicated",
    RAM: 16,
    SSD: 200,
    transfer: 0,
    price: 0,
    isHardware: true,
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

  return `
    <article class="plan-card ${recommended ? "is-recommended" : ""} ${plan.isHardware ? "is-hardware" : ""}">
      ${plan.isHardware ? `<span class="badge animate-badge">Own for Less</span>` : ""}
      ${recommended ? `<span class="badge badge-recommended">Recommended</span>` : ""}
      <div class="plan-provider">${plan.provider}</div>
      <h3>${plan.name}</h3>
      <div class="plan-price">${price}</div>
      <div class="plan-specs">
        <span class="cpu-spec">${plan.vCPU} vCPU (${cpuTypeLabel})${tooltip}</span>
        <span>${plan.RAM} GB RAM${plan.isHardware ? " (1-16 GB range)" : ""}</span>
        <span>${plan.SSD} GB SSD</span>
        ${transferLine}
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
      ? `<h2>You could save <strong>$${results.overpay.toFixed(0)}/mo</strong> by switching to <span class="result-pill">${planName}</span>.</h2><p>Estimated 10-year savings: <strong>$${results.savings10yr.toLocaleString()}</strong></p>`
      : `<h2>You're getting a great deal. Our recommended <span class="result-pill">${planName}</span> would cost <strong>$${results.plan.price}/mo</strong>.</h2>`;

    // Transparency: show the math we used.
    const b = results.breakdown || {};
    const probeNote = b.probeFallback
      ? `<span class="hint-pill">Defaults used (probe unavailable)</span>`
      : b.cloudflare
        ? `<span class="hint-pill">Cloudflare detected → cache 85%</span>`
        : `<span class="hint-pill">Live probe</span>`;
    const cpuClass = b.needsDedicated ? "Dedicated CPU recommended" : "Shared CPU is fine";

    headline.insertAdjacentHTML("beforeend", `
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
          Workers = ceil(uncached_RPS × backend_time × 1.5) · vCPU = ceil(workers / 4) · RAM = ceil(workers × MB / 1024 + 1.5 GB OS) · Transfer = visitors × page_KB / 1 TB.
          Assumes 15% of daily traffic falls in the peak hour and 50% headroom on workers. Estimates only — measured load can differ.
        </p>
      </details>
      <div class="hardware-save">
        <h3>Save more by owning your hardware</h3>
        <a class="primary-action btn-primary" href="https://calendly.com/christopher-_-ryan/cut-your-hosting-costs-strategy-call" target="_blank" rel="noopener noreferrer">Book a Consultation</a>
      </div>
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
  const status = document.querySelector("#modelStatus");
  if (status) status.textContent = "3D model failed to load";
});
