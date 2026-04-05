/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

// Extract the project ref from the Supabase URL
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const ref = url.replace("https://", "").replace(".supabase.co", "");
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

async function runSQL(sql, label) {
  console.log(`\nRunning ${label}...`);

  // Use the Supabase SQL endpoint (available via service role)
  const res = await fetch(`${url}/rest/v1/`, {
    method: "GET",
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
    },
  });

  // The only reliable way to run SQL on hosted Supabase is the /sql endpoint
  // which is accessible via the service role key
  const sqlRes = await fetch(`${url}/rest/v1/rpc/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({}),
  });

  // Not available. Let's try a different approach - create tables individually
  return false;
}

async function createTablesViaClient() {
  const { createClient } = require("@supabase/supabase-js");
  const supabase = createClient(url, serviceKey, {
    db: { schema: "public" },
  });

  // We'll need to create a serverless function or use the SQL editor
  // But we can verify connectivity
  const { data, error } = await supabase.from("profiles").select("id").limit(0);
  if (error) {
    console.log("profiles table:", error.message);
  } else {
    console.log("profiles table: exists");
  }

  // Check all expected tables
  const tables = [
    "profiles",
    "job_seekers",
    "recruiters",
    "jobs",
    "job_applications",
    "contact_submissions",
    "resume_submissions",
    "requirement_submissions",
    "accounts",
    "sessions",
    "verification_tokens",
  ];

  const missing = [];
  for (const table of tables) {
    const { error } = await supabase.from(table).select("id").limit(0);
    const status = error ? `MISSING (${error.code})` : "OK";
    console.log(`  ${table}: ${status}`);
    if (error) missing.push(table);
  }

  if (missing.length > 0) {
    console.log(`\n${missing.length} tables are missing.`);
    console.log("\n=== ACTION REQUIRED ===");
    console.log(
      "Go to your Supabase Dashboard SQL Editor and run these files in order:\n",
    );
    console.log(
      `  1. ${path.resolve(__dirname, "../lib/supabase/schema.sql")}`,
    );
    console.log(
      `  2. ${path.resolve(__dirname, "../lib/supabase/schema-extra.sql")}`,
    );
    console.log("\nOr copy-paste the SQL below:\n");
    console.log("--- schema.sql ---");
    console.log(
      fs.readFileSync(
        path.join(__dirname, "../lib/supabase/schema.sql"),
        "utf8",
      ),
    );
    console.log("\n--- schema-extra.sql ---");
    console.log(
      fs.readFileSync(
        path.join(__dirname, "../lib/supabase/schema-extra.sql"),
        "utf8",
      ),
    );
  } else {
    console.log("\nAll tables exist!");
  }
}

createTablesViaClient().catch(console.error);
