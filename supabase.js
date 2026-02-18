import CONFIG from './config.js';

// Usaremos la versión de CDN en los archivos HTML, 
// pero este archivo exportará el cliente inicializado.
const { createClient } = window.supabase;

export const supabase = createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON_KEY);
