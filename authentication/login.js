import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';
import { CONFIG } from '../pass/public.js';

const SUPABASE_URL = CONFIG.SUPABASE_URL;
const SUPABASE_ANON_KEY = CONFIG.SUPABASE_ANON_KEY;
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById('login-form');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const messageDiv = document.getElementById('message');
const signupButton = document.getElementById('signup-button');

function showMessage(text, type = 'error') {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
}

async function redirectAfterLogin() {
    window.location.href = '../home/home.html';
}

async function checkSession() {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) {
        console.error('Erro ao verificar sessão:', error.message);
        return;
    }

    if (session?.user) {
        redirectAfterLogin();
    }
}

checkSession();

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    showMessage('Entrando...', 'success');

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage('Preencha e-mail e senha corretamente.', 'error');
        return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        console.error('Erro de login:', error.message);
        showMessage(error.message || 'Erro ao fazer login. Verifique seus dados.', 'error');
        return;
    }

    if (data?.user) {
        showMessage('Login realizado com sucesso! Redirecionando...', 'success');
        setTimeout(redirectAfterLogin, 900);
    } else {
        showMessage('Não foi possível entrar. Tente novamente.', 'error');
    }
});

signupButton.addEventListener('click', async () => {
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showMessage('Digite e-mail e senha para criar sua conta.', 'error');
        return;
    }

    showMessage('Criando conta...', 'success');

    const { data, error } = await supabase.auth.signUp({
        email,
        password
    });

    if (error) {
        console.error('Erro de cadastro:', error.message);
        showMessage(error.message || 'Erro ao criar conta.', 'error');
        return;
    }

    if (data?.user) {
        showMessage('Conta criada! Verifique seu e-mail para confirmar.', 'success');
    } else {
        showMessage('Conta criada, confira seu e-mail para ativar.', 'success');
    }
});
