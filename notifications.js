export const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
        console.log("Este navegador no soporta notificaciones.");
        return false;
    }

    if (Notification.permission === "granted") return true;

    if (Notification.permission !== "denied") {
        const permission = await Notification.requestPermission();
        return permission === "granted";
    }

    return false;
};

export const showNotification = (title, body) => {
    if (Notification.permission === "granted") {
        new Notification(title, {
            body: body,
            icon: '/icon-192.png' // Asegúrate de tener un icono o usar uno genérico
        });
    }
};

/**
 * Chequea si hay recordatorios que necesiten notificación hoy.
 */
export const checkAndNotify = (reminders) => {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    reminders.forEach(reminder => {
        const vencimiento = new Date(reminder.proxima_fecha);
        const diasAviso = parseInt(reminder.aviso_antes_dias);

        // Calcular la fecha desde la cual empezar a avisar
        const fechaAviso = new Date(vencimiento);
        fechaAviso.setDate(fechaAviso.getDate() - diasAviso);

        if (hoy >= fechaAviso && reminder.activo) {
            const diasRestantes = Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24));
            let mensaje = '';

            if (diasRestantes === 0) mensaje = `¡Hoy vence el plazo de ${reminder.nombre}!`;
            else if (diasRestantes < 0) mensaje = `${reminder.nombre} está VENCIDO por ${Math.abs(diasRestantes)} días.`;
            else mensaje = `${reminder.nombre} vencerá en ${diasRestantes} días.`;

            if (mensaje) {
                showNotification("Recordatorio de Compra", mensaje);
            }
        }
    });
};
