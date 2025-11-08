/*
 * Script principal da Uvateca
 * Lógica para abrir/fechar a Sidebar
 * Lógica para gerenciar o estado de login
 */

document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. LÓGICA DE ABRIR/FECHAR SIDEBAR ---
    const userIconBtn = document.getElementById("user-icon-btn");
    const sidebar = document.getElementById("user-sidebar");

    if (userIconBtn && sidebar) {
        userIconBtn.addEventListener("click", function(event) {
            event.preventDefault(); 
            sidebar.classList.toggle("active");
        });
    }

    // --- 2. LÓGICA DE ESTADO DE LOGIN ---
    atualizarEstadoSidebar();


    // --- 3. LÓGICA DE LOGOUT ---
    const logoutBtn = document.getElementById("nav-logout");
    if(logoutBtn) {
        logoutBtn.addEventListener("click", function(event) {
            event.preventDefault();
            // Remove o usuário do localStorage
            localStorage.removeItem('uvatecaUser');
            // Atualiza a sidebar para o estado deslogado
            atualizarEstadoSidebar();
            // Redireciona para a home
            window.location.href = 'index.html';
        });
    }

});

/**
 * Verifica o localStorage e atualiza a sidebar para o estado
 * de "Logado" ou "Deslogado".
 */
function atualizarEstadoSidebar() {
    const userName = localStorage.getItem('uvatecaUser');

    // Seleciona todos os elementos que vamos alterar
    const profileLogado = document.getElementById('sidebar-logado');
    const profileDeslogado = document.getElementById('sidebar-deslogado');
    const welcomeText = document.getElementById('welcome-msg-text');
    
    const navBiblioteca = document.getElementById('nav-biblioteca');
    const navAlugados = document.getElementById('nav-alugados');
    const navLogin = document.getElementById('nav-login');
    const navLogout = document.getElementById('nav-logout');

    // Garante que os elementos existem antes de tentar mudá-los
    if (!profileLogado || !profileDeslogado || !navLogin || !navLogout) {
        return; // Sai da função se os elementos principais não estiverem na página
    }

    if (userName) {
        // --- ESTADO LOGADO ---
        profileLogado.style.display = 'block';
        profileDeslogado.style.display = 'none';
        
        // Capitaliza o nome (ex: "admin" -> "Admin")
        const nomeCapitalizado = userName.charAt(0).toUpperCase() + userName.slice(1);
        welcomeText.textContent = `Bem-vindo(a), ${nomeCapitalizado}!`;

        navBiblioteca.style.display = 'list-item';
        navAlugados.style.display = 'list-item';
        navLogin.style.display = 'none';
        navLogout.style.display = 'list-item';

    } else {
        // --- ESTADO DESLOGADO ---
        profileLogado.style.display = 'none';
        profileDeslogado.style.display = 'block';

        navBiblioteca.style.display = 'none';
        navAlugados.style.display = 'none';
        navLogin.style.display = 'list-item';
        navLogout.style.display = 'none';
    }
}