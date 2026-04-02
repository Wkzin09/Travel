// Seleção de elementos
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// Funções de alternância de tela
function clearInputs() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = '');
}

showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    clearInputs();
    loginForm.classList.remove("active");
    registerForm.classList.add("active");
});

showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    clearInputs();
    registerForm.classList.remove("active");
    loginForm.classList.add("active");
});

// --- LÓGICA DE CADASTRO E LOGIN ---

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Captura os dados do formulário
    const formData = new FormData();
    formData.append('nome', registerForm.querySelector('input[type="text"]').value);
    formData.append('email', registerForm.querySelector('input[type="email"]').value);
    formData.append('senha', registerForm.querySelector('input[type="password"]').value);

    // Exemplo de como deve estar no seu script.js
    const response = await fetch('login.php', {
        method: 'POST',
        body: formData
    });

    const data = await response.json(); // Lê o JSON que o PHP enviou

    if (data.success) {
        // Salva o nome que veio do banco de dados!
        localStorage.setItem("usuarioLogado", data.nome);
        window.location.href = "home.html";
    } else {
        alert(data.message);
    }

    const result = await response.json();

    if (result.status === "success") {
        alert("Utilizador registado com sucesso no Banco de Dados!");
        showLogin.click();
    } else {
        alert("Erro: " + result.message);
    }
});

// 2. Evento de Login (Verificação de erro)
// ... (mantenha o resto do código anterior igual)

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    // Pega os valores dos inputs
    const emailVal = loginForm.querySelector('input[type="email"]').value;
    const passwordVal = loginForm.querySelector('input[type="password"]').value;

    const formData = new FormData();
    formData.append('email', emailVal);
    formData.append('password', passwordVal);

    try {
        const response = await fetch('login.php', {
            method: 'POST',
            body: formData
        });

        // Isso vai ler o que o PHP respondeu
        const textoDaResposta = await response.text(); 
        
        // Tenta transformar em JSON
        const data = JSON.parse(textoDaResposta);

        if (data.success) {
            localStorage.setItem("usuarioLogado", data.nome);
            window.location.href = "home.html";
        } else {
            alert(data.message);
        }
    } catch (error) {
        console.error("Erro ao ler a resposta do servidor:", error);
        alert("O servidor respondeu algo errado. Verifique o console.");
    }
});

// ... (mantenha a função showError e os eventos de toggle)

// Função para exibir erro de forma visual
function showError(message) {
    // Você pode usar um alert ou criar um elemento de texto vermelho no HTML
    alert(message);

    // Opcional: Adicionar classe de erro nos inputs para feedback visual
    const inputs = loginForm.querySelectorAll('input');
    inputs.forEach(input => {
        input.style.borderColor = "#ef4444"; // Cor de erro (vermelho)
        setTimeout(() => input.style.borderColor = "", 2000); // Remove após 2s
    });
}