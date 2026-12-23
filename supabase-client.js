const SUPABASE_URL = 'https://easoxuorbdngfbqeszmk.supabase.co';
const SUPABASE_PUBLISHABLE_KEY =
    'sb_publishable_ebxmZ66AjT30v4gMFBFRBA_FTyK-dPp';

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
