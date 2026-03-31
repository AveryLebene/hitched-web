/**
 * Hitched Web — site constants & env
 *
 * Forms use Supabase (Postgres). After creating a project at https://supabase.com:
 * 1. Run the SQL in supabase/migrations/20260331000000_initial_leads.sql (SQL Editor)
 * 2. Project Settings → API: copy Project URL and anon public key
 * 3. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env
 */

export const CONTACT_EMAIL = "hitched.upp@gmail.com";
export const CONTACT_PHONE = "+233 55 738 8700";
export const WHATSAPP_NUMBER = "233557388700";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/hitchedapp",
  twitter: "https://x.com/hitchedapp",
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
};
