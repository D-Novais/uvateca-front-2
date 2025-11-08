/*
 * Lógica de Simulação de Login da Uvateca
 */
document.addEventListener("DOMContentLoaded", function() {
    
    const loginForm = document.getElementById("login-form");

    loginForm.addEventListener("submit", function(event) {
        event.preventDefault(); 
        const email = document.getElementById("email").value.trim();

        // 1. Pega o nome do usuário (a parte antes do @)
        // Ex: "admin@uvateca.com" vira "admin"
        const userName = email.split('@')[0];

        // 2. SALVA O USUÁRIO NO LOCALSTORAGE
        // Isso "loga" o usuário no navegador
        localStorage.setItem('uvatecaUser', userName);

        // 3. Lógica de decisão (como antes)
        if (email === "admin@uvateca.com") {
            alert("Bem-vindo, Administrador! Redirecionando...");
            window.location.href = "painel-admin.html";
        } else if (email === "func@uvateca.com") {
            alert("Bem-vindo, Funcionário! Redirecionando...");
            window.location.href = "painel-funcionario.html";
        } else {
            alert("Login realizado com sucesso!");
            window.location.href = "index.html"; 
        }
    });
});