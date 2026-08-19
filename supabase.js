const SUPABASE_URL = "https://qczyjqrapkaalymqlvfw.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_VS4JGgOu8l5Ty3MOcdUrPw_fOsXVTCD";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);