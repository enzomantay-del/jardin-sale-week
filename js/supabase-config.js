// Configuracion publica de Supabase (solo anon key).
window.SUPABASE_URL = "https://ldtfdsipdjrmcgcsbrfc.supabase.co";
window.SUPABASE_ANON_KEY = "sb_publishable_2wEXxWy-JQWQAEKE4NCPjQ_7XFhsQ4h";

window.EXAMPLE_OFFER_OWNER_IDS = ["0b2bcf1e-754b-490e-bf75-edb788dc3180"];

window.getSupabaseClient = function getSupabaseClient() {
  if (!window.supabase || !window.SUPABASE_URL || !window.SUPABASE_ANON_KEY) {
    return null;
  }
  return window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
};
