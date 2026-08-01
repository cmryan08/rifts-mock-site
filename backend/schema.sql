CREATE TABLE IF NOT EXISTS agency_applications (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  agency_name TEXT NOT NULL,
  agency_website TEXT NOT NULL,
  sites_managed INTEGER NOT NULL CHECK (sites_managed > 0),
  suitable_sites INTEGER NOT NULL CHECK (suitable_sites >= 0 AND suitable_sites <= sites_managed),
  current_hosts TEXT NOT NULL,
  monthly_spend REAL NOT NULL CHECK (monthly_spend > 0),
  traffic_pattern TEXT NOT NULL,
  workload_flags_json TEXT NOT NULL,
  node_location TEXT NOT NULL,
  main_goal TEXT NOT NULL,
  pilot_acknowledgement INTEGER NOT NULL CHECK (pilot_acknowledgement = 1),
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS agency_applications_created_at_idx
  ON agency_applications (created_at DESC);

CREATE INDEX IF NOT EXISTS agency_applications_email_idx
  ON agency_applications (email);
