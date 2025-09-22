// Calculadora de IMC
if(document.getElementById('imcForm')){
    document.getElementById('imcForm').addEventListener('submit', function(e) {
        e.preventDefault();
        let peso = parseFloat(document.getElementById('peso').value);
        let altura = parseFloat(document.getElementById('altura').value);
        let imc = peso / (altura * altura);
        imc = imc.toFixed(2);
        document.getElementById('resultadoIMC').textContent = `Seu IMC é ${imc}`;
    });
}

// Contato
if(document.getElementById('contatoForm')){
    document.getElementById('contatoForm').addEventListener('submit', function(e){
        e.preventDefault();
        document.getElementById('msgContato').textContent = "Mensagem enviada com sucesso!";
        this.reset();
    });
}

// Login simples
if(document.getElementById('loginForm')){
    document.getElementById('loginForm').addEventListener('submit', function(e){
        e.preventDefault();
        let usuario = this.querySelector('input[type="text"]').value;
        let senha = this.querySelector('input[type="password"]').value;

        if(usuario === "admin" && senha === "1234"){
            document.getElementById('msgLogin').textContent = "Login realizado com sucesso!";
        } else {
            document.getElementById('msgLogin').textContent = "Usuário ou senha incorretos!";
        }
    });
}

// Calculadora de IMC
if(document.getElementById('imcForm')){
    document.getElementById('imcForm').addEventListener('submit', function(e) {
        e.preventDefault();
       let peso = parseFloat(document.getElementById('peso').value);
let alturaCm = parseFloat(document.getElementById('altura').value);
let altura = alturaCm / 100; // converte cm para m

        let imc = peso / (altura * altura);
        imc = imc.toFixed(2);
        document.getElementById('resultadoIMC').textContent = `Seu IMC é ${imc}`;
    });
}

// Contato
if(document.getElementById('contatoForm')){
    document.getElementById('contatoForm').addEventListener('submit', function(e){
        e.preventDefault();
        document.getElementById('msgContato').textContent = "Mensagem enviada com sucesso!";
        this.reset();
    });
}

// Login simples
if(document.getElementById('loginForm')){
    document.getElementById('loginForm').addEventListener('submit', function(e){
        e.preventDefault();
        let usuario = this.querySelector('input[type="text"]').value;
        let senha = this.querySelector('input[type="password"]').value;

        // Aqui você pode integrar com banco ou armazenamento local
        if(usuario === "admin" && senha === "1234"){
            document.getElementById('msgLogin').textContent = "Login realizado com sucesso!";
        } else {
            document.getElementById('msgLogin').textContent = "Usuário ou senha incorretos!";
        }
    });
}

// Cadastro simples
if(document.getElementById('cadastroForm')){
    document.getElementById('cadastroForm').addEventListener('submit', function(e){
        e.preventDefault();

        let nome = document.getElementById('nome').value;
        let email = document.getElementById('email').value;
        let usuario = document.getElementById('usuario').value;
        let senha = document.getElementById('senha').value;
        let confirmaSenha = document.getElementById('confirmaSenha').value;

        if(senha !== confirmaSenha){
            document.getElementById('msgCadastro').textContent = "As senhas não coincidem!";
            document.getElementById('msgCadastro').style.color = "red";
            return;
        }

        // Armazenar usuário no localStorage (exemplo simples)
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        usuarios.push({nome, email, usuario, senha});
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        document.getElementById('msgCadastro').textContent = "Cadastro realizado com sucesso!";
        document.getElementById('msgCadastro').style.color = "#1abc9c";
        this.reset();
    });
}

// app.js
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm&quot;;

// ===== CONFIG SUPABASE =====
const SUPABASE_URL = "https://mcfsycndtlkpvburzxfy.supabase.co/;;   // troque
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1jZnN5Y25kdGxrcHZidXJ6eGZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxNDE2ODMsImV4cCI6MjA3MzcxNzY4M30.R1qJfLmJ0Dt7UoF59vY-5FQWCDHK5gfy1M_kTYLkobQ"; // troque
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== ELEMENTOS =====
const tabs = document.querySelectorAll('.tab');
const panes = document.querySelectorAll('.pane');   
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const authMsg = document.getElementById('authMsg');
const privateArea = document.getElementById('privateArea');
const welcomeUser = document.getElementById('welcomeUser');
const logoutBtn = document.getElementById('logoutBtn');

const showMsg = (text, type = "success") => {
  if (!authMsg) return;
  authMsg.textContent = text;
  authMsg.className = `msg ${type}`;
};
const clearMsg = () => showMsg("");

// ===== TROCA DE ABAS =====
tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    panes.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// ===== CADASTRO =====
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMsg();

    const nome = document.getElementById('regNome').value.trim();
    const dataNascimento = document.getElementById('regNascimento').value || null;
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const telefone = document.getElementById('regTelefone').value.trim();
    const usuario = document.getElementById('regUsuario').value.trim().toLowerCase();
    const senha = document.getElementById('regSenha').value;

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password: senha,
        options: {
          data: { full_name: nome, dob: dataNascimento, phone: telefone, username: usuario }
        }
      });

      if (error) {
        showMsg("Erro ao cadastrar: " + error.message, "error");
        return;
      }

      showMsg("Conta criada! Verifique seu e-mail se precisar confirmar.", "success");
      registerForm.reset();
      document.querySelector('.tab[data-tab="login-pane"]').click();
    } catch (err) {
      console.error(err);
      showMsg("Erro inesperado ao cadastrar.", "error");
    }
  });
}

// ===== LOGIN =====
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearMsg();

    let userOrEmail = document.getElementById('loginUser').value.trim().toLowerCase();
    const pass = document.getElementById('loginPass').value;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: userOrEmail,
        password: pass
      });

      if (error) {
        showMsg("Erro ao entrar: " + error.message, "error");
        return;
      }

      showMsg("Login realizado com sucesso!", "success");
      loginForm.reset();
    } catch (err) {
      console.error(err);
      showMsg("Erro inesperado no login.", "error");
    }
  });
}

// ===== ESTADO DE AUTENTICAÇÃO =====
supabase.auth.onAuthStateChange((_event, session) => {
  if (session?.user) {
    privateArea.classList.remove('hidden');
    welcomeUser.textContent = `Bem-vindo, ${session.user.user_metadata?.full_name || session.user.email}!`;
  } else {
    privateArea.classList.add('hidden');
  }
});

// ===== LOGOUT =====
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut();
    showMsg("Você saiu da conta.", "success");
  });
}
