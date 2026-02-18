import { checkUser } from './auth.js';
import { supabase } from './supabase.js';
import { saveReminder } from './reminders.js';

const form = document.getElementById('reminder-form');
const formTitle = document.getElementById('form-title');
const feedback = document.getElementById('form-feedback');

async function init() {
    const user = await checkUser();
    if (!user) return;

    const urlParams = new URLSearchParams(window.location.search);
    const reminderId = urlParams.get('id');

    if (reminderId) {
        formTitle.textContent = 'Editar Recordatorio';
        loadReminder(reminderId);
    }

    form.onsubmit = async (e) => {
        e.preventDefault();

        const reminderData = {
            id: reminderId,
            nombre: document.getElementById('nombre').value,
            fecha_compra: document.getElementById('fecha_compra').value,
            duracion_dias: parseInt(document.getElementById('duracion_dias').value),
            aviso_antes_dias: parseInt(document.getElementById('aviso_antes_dias').value)
        };

        if (reminderData.duracion_dias <= 0 || reminderData.aviso_antes_dias < 0) {
            showFeedback('Los días deben ser mayores a cero.', 'error');
            return;
        }

        try {
            await saveReminder(reminderData);
            window.location.href = 'dashboard.html';
        } catch (err) {
            showFeedback(err.message, 'error');
        }
    };
}

async function loadReminder(id) {
    const { data, error } = await supabase
        .from('reminders')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        showFeedback('No se pudo cargar el recordatorio.', 'error');
        return;
    }

    document.getElementById('nombre').value = data.nombre;
    document.getElementById('fecha_compra').value = data.fecha_compra;
    document.getElementById('duracion_dias').value = data.duracion_dias;
    document.getElementById('aviso_antes_dias').value = data.aviso_antes_dias;
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
}

init();
