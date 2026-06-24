// Copiar a supabase-config.js y completar con tu proyecto Supabase.
// IMPORTANTE: usar SOLO la anon key pública, nunca la service role key.
window.SUPABASE_URL = "https://TU-PROYECTO.supabase.co";
window.SUPABASE_ANON_KEY = "TU-ANON-KEY";

window.EXAMPLE_OFFER_OWNER_IDS = [];

window.getSupabaseClient = function getSupabaseClient() {
  if (!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
    return null;
  }
  return window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
};
