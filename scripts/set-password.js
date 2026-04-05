/* eslint-disable @typescript-eslint/no-require-imports */
const { createClient } = require("@supabase/supabase-js");
const bcrypt = require("bcryptjs");

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

async function setPassword() {
  const email = process.argv[2];
  const password = process.argv[3];

  if (!email || !password) {
    console.log("Usage: node scripts/set-password.js <email> <password>");
    process.exit(1);
  }

  const { data: profile, error: fetchErr } = await supabase
    .from("profiles")
    .select("id, email, role, password_hash")
    .eq("email", email)
    .single();

  if (fetchErr || !profile) {
    console.log("Profile not found for email:", email);
    process.exit(1);
  }

  console.log(
    "Found profile:",
    profile.id,
    profile.email,
    "role:",
    profile.role,
  );

  const hash = await bcrypt.hash(password, 12);

  const { error: updateErr } = await supabase
    .from("profiles")
    .update({ password_hash: hash })
    .eq("id", profile.id);

  if (updateErr) {
    console.log("Failed to update password:", updateErr.message);
    process.exit(1);
  }

  console.log("Password set successfully. You can now log in with:");
  console.log("  Email:", email);
  console.log("  Password:", password);
}

setPassword().catch(console.error);
