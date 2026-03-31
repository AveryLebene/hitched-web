import { createClient } from "@supabase/supabase-js";

let client;
let lastKey = "";

export function getSupabase() {
  const url = (import.meta.env.VITE_SUPABASE_URL ?? "")
    .trim()
    .replace(/\/+$/, "");
  const key = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? "").trim();
  if (!url || !key) return null;
  if (client && lastKey !== `${url}|${key}`) {
    client = undefined;
  }
  if (!client) {
    client = createClient(url, key);
    lastKey = `${url}|${key}`;
  }
  return client;
}
