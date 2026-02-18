/**
 * Configuración de la aplicación.
 * Las variables de entorno en Render se pueden inyectar mediante un script
 * que genere este archivo o definiendo window.ENV antes de cargar este script.
 */
const CONFIG = {
    SUPABASE_URL: window.REMOTE_CONFIG?.SUPABASE_URL || 'https://bcwdprsjftdaztiblsqm.supabase.co',
    SUPABASE_ANON_KEY: window.REMOTE_CONFIG?.SUPABASE_ANON_KEY || 'sb_publishable_31x30hCLBAIcCTo7oDGE9A_Pt_sE6-0'
};

export default CONFIG;

