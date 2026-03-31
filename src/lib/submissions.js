import { getSupabase } from "./supabaseClient";

function requireClient() {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env"
    );
  }
  return supabase;
}

function toSubmitError(error) {
  if (!error) return new Error("Submission failed.");
  const raw = [error.message, error.details, error.hint].filter(Boolean).join(" — ");
  const text = raw || "Submission failed.";

  if (/failed to fetch|networkerror|load failed|fetch/i.test(text)) {
    return new Error(
      "Cannot reach Supabase. Copy Project URL from Supabase → Settings → API into VITE_SUPABASE_URL (no trailing slash), restart the dev server, and confirm the project exists and is not paused."
    );
  }
  if (
    error.code === "PGRST205" ||
    /could not find the table|schema cache/i.test(text)
  ) {
    return new Error(
      "Tables are missing. Open Supabase → SQL Editor and run supabase/migrations/20260331000000_initial_leads.sql."
    );
  }
  if (/row-level security|rls|policy/i.test(text)) {
    return new Error(
      "Database security blocked this write. Re-run the migration SQL so anon INSERT policies exist on waitlist_signups and contact_messages."
    );
  }

  return new Error(text);
}

export async function submitContactMessage({ name, email, subject, message }) {
  const supabase = requireClient();
  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    subject,
    message,
  });
  if (error) throw toSubmitError(error);
}

export async function submitWaitlistSignup({
  fullName,
  email,
  phone,
  tier,
  interest,
}) {
  const supabase = requireClient();
  const { error } = await supabase.from("waitlist_signups").insert({
    full_name: fullName,
    email,
    phone: phone || null,
    tier: tier || null,
    interest: interest || null,
  });
  if (error) throw toSubmitError(error);
}
