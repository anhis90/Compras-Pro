/**
 * Configuración de la aplicación.
 * Las variables de entorno en Render se pueden inyectar mediante un script
 * que genere este archivo o definiendo window.ENV antes de cargar este script.
 */
const CONFIG = {
    SUPABASE_URL: window.REMOTE_CONFIG?.SUPABASE_URL || 'YOUR_SUPABASE_URL',
    SUPABASE_ANON_KEY: window.REMOTE_CONFIG?.SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'
};

export default CONFIG;

