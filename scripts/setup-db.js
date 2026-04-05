/* eslint-disable @typescript-eslint/no-require-imports */
const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

async function runSQL(sql) {
  const { data, error } = await supabase.rpc("exec_sql", { sql_query: sql });
  return { data, error };
}

async function setupDB() {
  // Since we can't run raw SQL via the client library easily,
  // we'll create tables using the Supabase client

  console.log("Creating resume_submissions table...");
  // Try a simple insert to see if table exists
  const { error: checkErr } = await supabase
    .from("resume_submissions")
    .select("id")
    .limit(0);

  if (checkErr && checkErr.code === "PGRST205") {
    console.log(
      "Tables do not exist. Please run the SQL schema files in the Supabase SQL Editor:",
    );
    console.log("");
    console.log(
      "1. Go to https://supabase.com/dashboard → your project → SQL Editor",
    );
    console.log("2. Run the contents of: lib/supabase/schema.sql");
    console.log("3. Then run the contents of: lib/supabase/schema-extra.sql");
    console.log("");
    console.log("Alternatively, attempting to create tables via REST API...");

    // Try using the pg_meta endpoint or direct SQL via REST
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

    const schemaSQL = fs.readFileSync(
      path.join(__dirname, "../lib/supabase/schema.sql"),
      "utf8",
    );
    const extraSQL = fs.readFileSync(
      path.join(__dirname, "../lib/supabase/schema-extra.sql"),
      "utf8",
    );

    // Use the Supabase REST SQL endpoint
    for (const [label, sql] of [
      ["schema.sql", schemaSQL],
      ["schema-extra.sql", extraSQL],
    ]) {
      console.log(`\nExecuting ${label}...`);
      const res = await fetch(`${url}/rest/v1/rpc/exec_sql`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({ sql_query: sql }),
      });

      if (!res.ok) {
        // Try the pg endpoint
        console.log(`REST RPC not available. Trying pg endpoint...`);
        const pgRes = await fetch(`${url}/pg`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: key,
            Authorization: `Bearer ${key}`,
          },
          body: JSON.stringify({ query: sql }),
        });

        if (!pgRes.ok) {
          console.log(`Could not run ${label} automatically.`);
          console.log(
            "Please run the SQL manually in the Supabase dashboard SQL Editor.",
          );
        } else {
          console.log(`${label} executed successfully via pg endpoint.`);
        }
      } else {
        console.log(`${label} executed successfully.`);
      }
    }
  } else {
    console.log("Tables already exist.");
  }

  // Verify
  const { error: finalCheck } = await supabase
    .from("resume_submissions")
    .select("id")
    .limit(0);
  console.log(
    "\nFinal check - resume_submissions:",
    finalCheck ? finalCheck.message : "OK",
  );

  const { error: finalCheck2 } = await supabase
    .from("requirement_submissions")
    .select("id")
    .limit(0);
  console.log(
    "Final check - requirement_submissions:",
    finalCheck2 ? finalCheck2.message : "OK",
  );

  const { error: finalCheck3 } = await supabase
    .from("contact_submissions")
    .select("id")
    .limit(0);
  console.log(
    "Final check - contact_submissions:",
    finalCheck3 ? finalCheck3.message : "OK",
  );
}

setupDB().catch(console.error);
