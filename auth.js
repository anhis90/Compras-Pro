import { supabase } from './supabase.js';

const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginSection = document.getElementById('login-section');
const registerSection = document.getElementById('register-section');
const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const feedback = document.getElementById('auth-feedback');

// Toggle between login and register
if (showRegister) {
    showRegister.onclick = (e) => {
        e.preventDefault();
        loginSection.classList.add('hidden');
        registerSection.classList.remove('hidden');
        feedback.classList.remove('error', 'success');
    };
}

if (showLogin) {
    showLogin.onclick = (e) => {
        e.preventDefault();
        registerSection.classList.add('hidden');
        loginSection.classList.remove('hidden');
        feedback.classList.remove('error', 'success');
    };
}

const showFeedback = (message, type) => {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
};

// Signup logic
if (registerForm) {
    registerForm.onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
            });

            if (error) throw error;

            showFeedback('Registro exitoso. Revisa tu email para confirmar cuenta (o ya puedes entrar si no hay confirmación).', 'success');
        } catch (err) {
            showFeedback(err.message, 'error');
        }
    };
}

// Login logic
if (loginForm) {
    loginForm.onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) throw error;

            window.location.href = 'dashboard.html';
        } catch (err) {
            showFeedback(err.message, 'error');
        }
    };
}

// Check for active session on load
async function init() {
    const { data: { user } } = await supabase.auth.getUser();
    if (user && window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        window.location.href = 'dashboard.html';
    }
}

init();

export const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
        window.location.href = 'index.html';
    }
    return user;
};


export const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = 'index.html';
};
