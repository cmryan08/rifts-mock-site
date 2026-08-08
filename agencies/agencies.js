function trackAgencyEvent(name, details = {}) {
  if (!name) return;
  window.dataLayer?.push({ event: name, ...details });
}

document.querySelectorAll("[data-event]").forEach((element) => {
  element.addEventListener("click", () => trackAgencyEvent(element.dataset.event));
});

function initNetworkStory() {
  const network = document.querySelector("#agencyNetwork");
  const buttons = [...document.querySelectorAll("[data-mode-button]")];
  const messages = [...document.querySelectorAll("[data-mode-copy]")];
  if (!network || !buttons.length) return;

  const modes = buttons.map((button) => button.dataset.modeButton);
  let activeIndex = 0;
  let timer;

  const showMode = (mode, manual = false) => {
    const nextIndex = modes.indexOf(mode);
    if (nextIndex < 0) return;
    activeIndex = nextIndex;
    network.dataset.mode = mode;
    buttons.forEach((button) => button.setAttribute("aria-selected", String(button.dataset.modeButton === mode)));
    messages.forEach((message) => {
      message.hidden = message.dataset.modeCopy !== mode;
    });
    if (manual) trackAgencyEvent("agency_story_mode_selected", { mode });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      window.clearInterval(timer);
      showMode(button.dataset.modeButton, true);
    });
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = window.setInterval(() => {
      activeIndex = (activeIndex + 1) % modes.length;
      showMode(modes[activeIndex]);
    }, 4200);
  }
}

function initAgencyApplication() {
  const form = document.querySelector("#agencyApplication");
  if (!form) return;

  const status = document.querySelector("#agencyFormStatus");
  const submit = form.querySelector('button[type="submit"]');
  const estimate = document.querySelector("#portfolioModelResult");
  const steps = [...form.querySelectorAll("[data-form-step]")];
  const progress = [...form.querySelectorAll("[data-progress]")];
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  let currentStep = 1;
  let started = false;

  const fieldsByStep = {
    1: ["sitesManaged", "suitableSites", "monthlySpend", "trafficPattern"],
    2: ["currentHosts", "workloadFlags", "nodeLocation"],
    3: ["name", "email", "agencyName", "agencyWebsite", "pilotAcknowledgement"],
  };

  const setError = (field, message = "") => {
    const error = form.querySelector(`[data-error-for="${field}"]`);
    const nodes = [...form.querySelectorAll(`[name="${field}"]`)];
    if (error) {
      error.textContent = message;
      error.id = `${field}-error`;
    }
    nodes.forEach((node) => {
      if (message) {
        node.setAttribute("aria-invalid", "true");
        node.setAttribute("aria-describedby", `${field}-error`);
      } else {
        node.removeAttribute("aria-invalid");
        node.removeAttribute("aria-describedby");
      }
    });
  };

  const values = () => {
    const formData = new FormData(form);
    return {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      agencyName: String(formData.get("agencyName") || "").trim(),
      agencyWebsite: String(formData.get("agencyWebsite") || "").trim(),
      sitesManaged: String(formData.get("sitesManaged") || ""),
      suitableSites: String(formData.get("suitableSites") || ""),
      currentHosts: String(formData.get("currentHosts") || "").trim(),
      monthlySpend: String(formData.get("monthlySpend") || ""),
      trafficPattern: String(formData.get("trafficPattern") || ""),
      workloadFlags: formData.getAll("workloadFlags").map(String),
      nodeLocation: String(formData.get("nodeLocation") || ""),
      mainGoal: String(formData.get("mainGoal") || "Better margins and flexible capacity"),
      pilotAcknowledgement: formData.get("pilotAcknowledgement") === "on",
    };
  };

  const validateFields = (fieldNames, data) => {
    const errors = {};
    fieldNames.forEach((field) => setError(field));

    if (fieldNames.includes("sitesManaged")) {
      const number = Number(data.sitesManaged);
      if (data.sitesManaged === "" || !Number.isInteger(number) || number < 1) errors.sitesManaged = "Enter at least one site.";
    }
    if (fieldNames.includes("suitableSites")) {
      const number = Number(data.suitableSites);
      if (data.suitableSites === "" || !Number.isInteger(number) || number < 0) errors.suitableSites = "Enter a whole number.";
      if (Number.isInteger(number) && number > Number(data.sitesManaged)) errors.suitableSites = "This cannot be higher than your total sites.";
    }
    if (fieldNames.includes("monthlySpend") && (!data.monthlySpend || Number(data.monthlySpend) <= 0)) {
      errors.monthlySpend = "Enter your current monthly spend.";
    }
    if (fieldNames.includes("trafficPattern") && !data.trafficPattern) errors.trafficPattern = "Select one option.";
    if (fieldNames.includes("currentHosts") && !data.currentHosts) errors.currentHosts = "Tell us which host or hosts you use.";
    if (fieldNames.includes("workloadFlags") && !data.workloadFlags.length) errors.workloadFlags = "Select at least one option.";
    if (fieldNames.includes("nodeLocation") && !data.nodeLocation) errors.nodeLocation = "Select one option.";
    if (fieldNames.includes("name") && !data.name) errors.name = "Enter your name.";
    if (fieldNames.includes("email")) {
      if (!data.email) errors.email = "Enter your work email.";
      else if (!/\S+@\S+\.\S+/.test(data.email)) errors.email = "Enter a valid work email.";
    }
    if (fieldNames.includes("agencyName") && !data.agencyName) errors.agencyName = "Enter your agency name.";
    if (fieldNames.includes("agencyWebsite")) {
      if (!data.agencyWebsite) errors.agencyWebsite = "Enter your agency website.";
      else {
        try {
          const url = new URL(data.agencyWebsite);
          if (!["http:", "https:"].includes(url.protocol)) throw new Error("Invalid protocol");
        } catch {
          errors.agencyWebsite = "Include the full URL, starting with https://";
        }
      }
    }
    if (fieldNames.includes("pilotAcknowledgement") && !data.pilotAcknowledgement) {
      errors.pilotAcknowledgement = "Tick this box to confirm you understand the pilot.";
    }

    Object.entries(errors).forEach(([field, message]) => setError(field, message));
    return errors;
  };

  const renderEstimate = (data) => {
    if (!estimate) return;
    const sites = Number(data.sitesManaged);
    const suitable = Number(data.suitableSites);
    const spend = Number(data.monthlySpend);
    const share = Math.round((suitable / sites) * 100);
    const likelyFit = sites >= 15 && suitable >= 8 && spend >= 250;

    estimate.querySelector("#modelFitLabel").textContent = likelyFit ? "Likely a strong fit" : "Worth a closer look";
    estimate.querySelector("#modelShare").textContent = `${share}%`;
    estimate.querySelector("#modelHeadline").textContent = `About ${suitable} of your ${sites} sites could live on the box.`;
    estimate.querySelector("#modelCurrentCost").textContent = currency.format(spend * 36);
    estimate.querySelector("#modelRiftsBase").textContent = currency.format(2500 + 129 * 36);
    trackAgencyEvent("agency_portfolio_modeled", { likely_fit: likelyFit, suitable_share: share });
  };

  const showStep = (number) => {
    currentStep = number;
    steps.forEach((step) => {
      step.hidden = Number(step.dataset.formStep) !== number;
    });
    progress.forEach((item) => {
      const itemNumber = Number(item.dataset.progress);
      item.classList.toggle("is-active", itemNumber === number);
      item.classList.toggle("is-complete", itemNumber < number);
    });
    steps.find((step) => Number(step.dataset.formStep) === number)?.querySelector("input, select")?.focus({ preventScroll: true });
  };

  form.addEventListener("focusin", () => {
    if (started) return;
    started = true;
    trackAgencyEvent("agency_fit_check_started");
  });

  form.addEventListener("change", (event) => {
    if (event.target.matches("[data-exclusive]") && event.target.checked) {
      form.querySelectorAll('input[name="workloadFlags"]:not([data-exclusive])').forEach((input) => {
        input.checked = false;
      });
    } else if (event.target.name === "workloadFlags" && event.target.checked) {
      const exclusive = form.querySelector("[data-exclusive]");
      if (exclusive) exclusive.checked = false;
    }
    if (event.target.name) setError(event.target.name);
  });

  form.querySelectorAll("[data-next-step]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = values();
      const errors = validateFields(fieldsByStep[currentStep], data);
      if (Object.keys(errors).length) {
        steps[currentStep - 1].querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      if (currentStep === 1) renderEstimate(data);
      trackAgencyEvent("agency_fit_step_completed", { step: currentStep });
      showStep(Math.min(3, currentStep + 1));
    });
  });

  form.querySelectorAll("[data-prev-step]").forEach((button) => {
    button.addEventListener("click", () => showStep(Math.max(1, currentStep - 1)));
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = values();
    const allFields = Object.values(fieldsByStep).flat();
    const errors = validateFields(allFields, data);
    if (Object.keys(errors).length) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      const invalidStep = steps.find((step) => step.contains(firstInvalid));
      if (invalidStep) showStep(Number(invalidStep.dataset.formStep));
      window.setTimeout(() => firstInvalid?.focus(), 0);
      status.className = "ag-form-status is-error";
      status.textContent = "A couple of fields need fixing. They are marked below.";
      return;
    }

    submit.disabled = true;
    submit.setAttribute("aria-busy", "true");
    submit.innerHTML = 'Sending… <span class="ag-spinner" aria-hidden="true"></span>';
    status.className = "ag-form-status";
    status.textContent = "";

    try {
      const response = await fetch("/api/agency-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (result.errors) Object.entries(result.errors).forEach(([field, message]) => setError(field, message));
        const error = new Error(result.error || "Submission failed");
        error.code = result.code;
        throw error;
      }
      trackAgencyEvent("agency_fit_check_submitted");
      form.querySelectorAll("input, select, button").forEach((control) => {
        control.disabled = true;
      });
      status.className = "ag-form-status is-success";
      status.innerHTML = "<strong>Got it.</strong> Christopher will look at your numbers and reply with a straight answer on fit, or one quick question if something is unclear.";
      status.focus();
    } catch (error) {
      trackAgencyEvent("agency_fit_check_failed");
      submit.disabled = false;
      submit.removeAttribute("aria-busy");
      submit.innerHTML = 'Get my fit report <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>';
      status.className = "ag-form-status is-error";
      status.innerHTML = error.code === "storage_not_configured"
        ? "<strong>We could not save that yet.</strong> The form works, but storage is not connected, so your answers were not kept."
        : 'That did not send. Your answers are still here, so try again, or email <a href="mailto:hello@rifts.cloud?subject=Agency%20portfolio%20fit">hello@rifts.cloud</a>.';
      status.focus();
    }
  });

  showStep(1);
}

initNetworkStory();
initAgencyApplication();
