import { randomUUID } from "node:crypto";

const TRAFFIC_PATTERNS = new Set(["Rarely", "Occasionally", "Often", "Unsure"]);
const NODE_LOCATIONS = new Set(["Agency office", "Existing server or network location", "Unsure"]);
const WORKLOAD_FLAGS = new Set([
  "WooCommerce",
  "Membership",
  "LMS",
  "Publication",
  "Regulated industry",
  "None of these",
]);

export class StorageNotConfiguredError extends Error {
  constructor() {
    super("Agency application storage is not configured.");
    this.name = "StorageNotConfiguredError";
    this.code = "storage_not_configured";
  }
}

function text(value, maximum = 255) {
  return String(value ?? "").trim().slice(0, maximum);
}

function wholeNumber(value) {
  const number = Number(value);
  return Number.isInteger(number) ? number : Number.NaN;
}

export function validateAgencyApplication(input = {}) {
  const application = {
    id: randomUUID(),
    name: text(input.name, 120),
    email: text(input.email, 254).toLowerCase(),
    agencyName: text(input.agencyName, 180),
    agencyWebsite: text(input.agencyWebsite, 500),
    sitesManaged: wholeNumber(input.sitesManaged),
    suitableSites: wholeNumber(input.suitableSites),
    currentHosts: text(input.currentHosts, 500),
    monthlySpend: Number(input.monthlySpend),
    trafficPattern: text(input.trafficPattern, 32),
    workloadFlags: Array.isArray(input.workloadFlags)
      ? [...new Set(input.workloadFlags.map((value) => text(value, 64)).filter(Boolean))]
      : [],
    nodeLocation: text(input.nodeLocation, 80),
    mainGoal: text(input.mainGoal || "Better margins and flexible capacity", 255),
    pilotAcknowledgement: input.pilotAcknowledgement === true,
    createdAt: new Date().toISOString(),
  };
  const errors = {};

  if (!application.name) errors.name = "Name is required.";
  if (!application.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(application.email)) {
    errors.email = "Enter a valid work email.";
  }
  if (!application.agencyName) errors.agencyName = "Agency name is required.";
  if (!application.agencyWebsite) {
    errors.agencyWebsite = "Agency website is required.";
  } else {
    try {
      const url = new URL(application.agencyWebsite);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Invalid protocol");
    } catch {
      errors.agencyWebsite = "Enter a full website URL including https://";
    }
  }
  if (!Number.isInteger(application.sitesManaged) || application.sitesManaged < 1) {
    errors.sitesManaged = "Enter at least one WordPress site.";
  }
  if (!Number.isInteger(application.suitableSites) || application.suitableSites < 0) {
    errors.suitableSites = "Enter a whole number of suitable sites.";
  } else if (Number.isInteger(application.sitesManaged) && application.suitableSites > application.sitesManaged) {
    errors.suitableSites = "Suitable sites cannot exceed total sites.";
  }
  if (!Number.isFinite(application.monthlySpend) || application.monthlySpend <= 0) {
    errors.monthlySpend = "Enter a positive monthly spend.";
  }
  if (!TRAFFIC_PATTERNS.has(application.trafficPattern)) {
    errors.trafficPattern = "Select a valid traffic pattern.";
  }
  if (!application.currentHosts) errors.currentHosts = "Current hosting information is required.";
  if (!application.workloadFlags.length || application.workloadFlags.some((flag) => !WORKLOAD_FLAGS.has(flag))) {
    errors.workloadFlags = "Select at least one valid workload option.";
  }
  if (!NODE_LOCATIONS.has(application.nodeLocation)) {
    errors.nodeLocation = "Select a valid node location.";
  }
  if (!application.pilotAcknowledgement) {
    errors.pilotAcknowledgement = "Confirm the pilot and rollback requirement.";
  }

  return { application, errors };
}

export function createAgencyApplicationRepository({ database } = {}) {
  return {
    async create(application) {
      if (!database) throw new StorageNotConfiguredError();

      database.prepare(`
        INSERT INTO agency_applications (
          id, name, email, agency_name, agency_website, sites_managed,
          suitable_sites, current_hosts, monthly_spend, traffic_pattern,
          workload_flags_json, node_location, main_goal,
          pilot_acknowledgement, created_at
        ) VALUES (
          @id, @name, @email, @agencyName, @agencyWebsite, @sitesManaged,
          @suitableSites, @currentHosts, @monthlySpend, @trafficPattern,
          @workloadFlagsJson, @nodeLocation, @mainGoal,
          @pilotAcknowledgement, @createdAt
        )
      `).run({
        ...application,
        workloadFlagsJson: JSON.stringify(application.workloadFlags),
        pilotAcknowledgement: application.pilotAcknowledgement ? 1 : 0,
      });

      return { id: application.id, createdAt: application.createdAt };
    },
  };
}
