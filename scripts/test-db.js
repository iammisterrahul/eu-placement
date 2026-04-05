// eslint-disable-next-line @typescript-eslint/no-require-imports
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

async function migrate() {
  // Check tables
  const { error: rErr } = await supabase
    .from("resume_submissions")
    .select("*")
    .limit(0);
  console.log("resume_submissions:", rErr ? rErr.message : "exists");

  const { error: qErr } = await supabase
    .from("requirement_submissions")
    .select("*")
    .limit(0);
  console.log("requirement_submissions:", qErr ? qErr.message : "exists");

  const { error: cErr } = await supabase
    .from("contact_submissions")
    .select("*")
    .limit(0);
  console.log("contact_submissions:", cErr ? cErr.message : "exists");

  // Try insert with status
  const { error: t1 } = await supabase.from("resume_submissions").insert({
    name: "__test__",
    email: "test@test.com",
    phone: "1234567",
    status: "pending",
  });
  console.log(
    "Insert with status:",
    t1 ? t1.message + " [code: " + t1.code + "]" : "OK",
  );

  if (!t1) {
    await supabase.from("resume_submissions").delete().eq("name", "__test__");
    console.log("Cleaned up test row");
  }

  // If failed, try without status
  if (t1) {
    const { error: t2 } = await supabase.from("resume_submissions").insert({
      name: "__test2__",
      email: "test2@test.com",
      phone: "1234567",
    });
    console.log(
      "Insert without status:",
      t2 ? t2.message + " [code: " + t2.code + "]" : "OK",
    );
    if (!t2) {
      await supabase
        .from("resume_submissions")
        .delete()
        .eq("name", "__test2__");
      console.log("Cleaned up test row");
    }
  }
}

migrate().catch(console.error);
