const apiURL = "http://localhost:3000/produtos";

// Carrega todos os produtos na tela inicial
async function carregarProdutos() {
  try {
    const response = await fetch(apiURL);
    if (!response.ok) throw new Error("Erro ao buscar produtos");
    const produtos = await response.json();

    const container = document.getElementById("produtos");
    if (!container) return; // Evita erro em páginas sem essa div

    container.innerHTML = produtos.map(produto => `
      <div class="col-md-4">
        <div class="card shadow-sm h-100">
          <img src="${produto.imagem}" class="card-img-top" alt="${produto.produto}" style="height: 450px;">
          <div class="card-body">
            <h5 class="card-title">${produto.produto}</h5>
            <p class="card-text">${produto.descricao}</p>
            <p><strong>R$ ${Number(produto.preco).toFixed(2)}</strong></p>
            <div class="d-flex justify-content-between">
              <button class="btn btn-sm btn-outline-primary" onclick="editarProduto(${produto.id})">Editar</button>
              <button class="btn btn-sm btn-danger" onclick="excluirProduto(${produto.id})">Excluir</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
  }
}

// Excluir produto
async function excluirProduto(id) {
  if (!confirm("Deseja excluir este produto?")) return;
  await fetch(`${apiURL}/${id}`, { method: "DELETE" });
  carregarProdutos();
}

// Redirecionar para edição
function editarProduto(id) {
  window.location.href = `cadastro_produtos.html?id=${id}`;
}

// Executa automaticamente quando a página carregar
document.addEventListener("DOMContentLoaded", carregarProdutos);
