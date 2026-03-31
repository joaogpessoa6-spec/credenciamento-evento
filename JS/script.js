// Selecionando elementos
const form = document.getElementById("form");
const lista = document.getElementById("lista");
const erro = document.getElementById("erro");
const toggleDark = document.getElementById("toggleDark");

// 🔥 Modo escuro
toggleDark.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// 🚀 Envio do formulário
form.addEventListener("submit", (e) => {
  e.preventDefault(); // impede recarregar a página

  // Pegando valores
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const cargo = document.getElementById("cargo").value.trim();

  // ✅ Validação
  if (!nome || !email || !telefone || !empresa || !cargo) {
    erro.textContent = "⚠️ Preencha todos os campos!";
    return;
  }

  // Limpa erro
  erro.textContent = "";

  // 🧾 Criando card do convidado
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
        <strong>${nome}</strong><br>
        ${email}<br>
        <button class="remover">Remover</button>
    `;

  // Adiciona na lista
  lista.appendChild(card);

  // ❌ Botão remover
  const btnRemover = card.querySelector(".remover");
  btnRemover.addEventListener("click", () => {
    card.remove();
  });

  // 🧹 Limpa formulário
  form.reset();
});

// ⌨️ Tecla ESC limpa formulário
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    form.reset();
    erro.textContent = "";
  }
});
