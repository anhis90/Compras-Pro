import { checkUser, logout } from './auth.js';
import { fetchReminders, markAsPurchased, deleteReminder, obtenerEstado } from './reminders.js';
import { requestNotificationPermission, checkAndNotify } from './notifications.js';

const userEmail = document.getElementById('user-email');
const logoutBtn = document.getElementById('logout-btn');
const notificationPrompt = document.getElementById('notification-prompt');
const enableNotificationsBtn = document.getElementById('enable-notifications');
const remindersList = document.getElementById('reminders-list');
const loadingState = document.getElementById('loading-state');
const emptyState = document.getElementById('empty-state');

async function init() {
    const user = await checkUser();
    if (!user) return;

    userEmail.textContent = user.email;

    // Check notification permission
    if (Notification.permission === 'default') {
        notificationPrompt.classList.remove('hidden');
    }

    enableNotificationsBtn.onclick = async () => {
        const granted = await requestNotificationPermission();
        if (granted) notificationPrompt.classList.add('hidden');
    };

    logoutBtn.onclick = logout;

    renderReminders();
}

async function renderReminders() {
    try {
        const reminders = await fetchReminders();
        loadingState.classList.add('hidden');

        if (reminders.length === 0) {
            emptyState.classList.remove('hidden');
            remindersList.innerHTML = '';
            return;
        }

        emptyState.classList.add('hidden');
        remindersList.innerHTML = '';

        reminders.forEach(reminder => {
            const estado = obtenerEstado(reminder.proxima_fecha, reminder.aviso_antes_dias);
            const card = document.createElement('div');
            card.className = `reminder-card ${estado.toLowerCase()}`;

            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0);
            const vencimiento = new Date(reminder.proxima_fecha);
            const diasRestantes = Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24));

            let statusText = 'OK';
            if (diasRestantes <= 0) statusText = 'Hoy vence / Vencido';
            else if (diasRestantes <= reminder.aviso_antes_dias) statusText = 'Vence pronto';

            card.innerHTML = `
                <div class="reminder-header">
                    <span class="reminder-name">${reminder.nombre}</span>
                    <span class="status-badge status-${estado.toLowerCase()}">${statusText}</span>
                </div>
                <div class="reminder-info">
                    <div><span>Próximo vencimiento:</span> <strong>${reminder.proxima_fecha}</strong></div>
                    <div><span>Faltan:</span> <strong>${diasRestantes} días</strong></div>
                </div>
                <div class="reminder-actions">
                    <button class="btn btn-secondary btn-sm edit-btn" data-id="${reminder.id}">Editar</button>
                    <button class="btn btn-danger btn-sm delete-btn" data-id="${reminder.id}">Eliminar</button>
                    <button class="btn btn-primary btn-sm bought-btn" data-id="${reminder.id}">¡Compré hoy!</button>
                </div>
            `;

            // Action listeners
            card.querySelector('.delete-btn').onclick = async () => {
                if (confirm('¿Estás seguro de eliminar este recordatorio?')) {
                    await deleteReminder(reminder.id);
                    renderReminders();
                }
            };

            card.querySelector('.edit-btn').onclick = () => {
                window.location.href = `reminder-form.html?id=${reminder.id}`;
            };

            card.querySelector('.bought-btn').onclick = async () => {
                await markAsPurchased(reminder);
                renderReminders();
            };

            remindersList.appendChild(card);
        });

        // Trigger notifications if needed
        checkAndNotify(reminders);

    } catch (err) {
        console.error(err);
        loadingState.textContent = 'Error al cargar recordatorios.';
    }
}

init();
