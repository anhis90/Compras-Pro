import { supabase } from './supabase.js';

/**
 * Calcula la próxima fecha de compra basada en la fecha de compra y los días de duración.
 * @param {string} fechaCompra - Formato YYYY-MM-DD
 * @param {number} duracionDias 
 * @returns {string} - Formato YYYY-MM-DD
 */
export const calcularProximaFecha = (fechaCompra, duracionDias) => {
    const fecha = new Date(fechaCompra);
    fecha.setDate(fecha.getDate() + parseInt(duracionDias));
    return fecha.toISOString().split('T')[0];
};

/**
 * Determina el estado del recordatorio.
 * @param {string} proximaFecha 
 * @param {number} avisoDias 
 * @returns {string} - 'URGENTE', 'PRONTO' o 'OK'
 */
export const obtenerEstado = (proximaFecha, avisoDias) => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const vencimiento = new Date(proximaFecha);
    const diasRestantes = Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24));

    if (diasRestantes <= 0) return 'URGENTE';
    if (diasRestantes <= avisoDias) return 'PRONTO';
    return 'OK';
};

/**
 * Obtiene todos los recordatorios del usuario.
 */
export const fetchReminders = async () => {
    const { data, error } = await supabase
        .from('reminders')
        .select('*')
        .order('proxima_fecha', { ascending: true });

    if (error) throw error;
    return data;
};

/**
 * Guarda un recordatorio (crear o editar).
 */
export const saveReminder = async (reminder) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("No hay usuario autenticado");

    const proxima_fecha = calcularProximaFecha(reminder.fecha_compra, reminder.duracion_dias);

    const payload = {
        ...reminder,
        user_id: user.id,
        proxima_fecha,
        activo: true
    };

    let result;
    if (reminder.id) {
        result = await supabase
            .from('reminders')
            .update(payload)
            .eq('id', reminder.id)
            .select();
    } else {
        result = await supabase
            .from('reminders')
            .insert([payload])
            .select();
    }

    if (result.error) throw result.error;
    return result.data[0];
};

/**
 * Elimina un recordatorio.
 */
export const deleteReminder = async (id) => {
    const { error } = await supabase
        .from('reminders')
        .delete()
        .eq('id', id);

    if (error) throw error;
};

/**
 * Marca como comprado hoy.
 */
export const markAsPurchased = async (reminder) => {
    const hoy = new Date().toISOString().split('T')[0];
    const proxima_fecha = calcularProximaFecha(hoy, reminder.duracion_dias);

    const { error } = await supabase
        .from('reminders')
        .update({
            fecha_compra: hoy,
            proxima_fecha: proxima_fecha
        })
        .eq('id', reminder.id);

    if (error) throw error;
};
