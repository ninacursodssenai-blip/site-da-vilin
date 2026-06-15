/* ==========================================
   CONFIGURAÇÕES GERAIS
========================================== */
const numeroWhatsApp = "5562999999999";
const carrinhoStorageKey = "acaiteria_mae_filho_carrinho";
const imagensStorageKey = "acaiteria_mae_filho_imagens";

/* ==========================================
   BASE DE DADOS DOS PRODUTOS
========================================== */
const produtos = [
  {
    id: 1,
    categoria: "Açaí Tradicional",
    nome: "Açaí Tradicional",
    descricao: "Açaí cremoso e gelado, ideal para quem gosta do sabor clássico.",
    precoBase: 12.0,
    imagem: "https://images.unsplash.com/photo-1625944525533-473f1a3d54b8?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: true,
    permiteComplementos: true,
    tamanhos: [
      { nome: "300ml", preco: 12.0 },
      { nome: "500ml", preco: 16.0 },
      { nome: "700ml", preco: 21.0 }
    ]
  },
  {
    id: 2,
    categoria: "Açaí Tradicional",
    nome: "Açaí Puro Premium",
    descricao: "Versão premium do açaí puro, mais encorpado e com sabor intenso.",
    precoBase: 14.0,
    imagem: "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: true,
    permiteComplementos: true,
    tamanhos: [
      { nome: "300ml", preco: 14.0 },
      { nome: "500ml", preco: 18.5 },
      { nome: "700ml", preco: 24.0 }
    ]
  },
  {
    id: 3,
    categoria: "Açaí com Frutas",
    nome: "Açaí com Banana e Morango",
    descricao: "Combinação clássica de açaí com banana fresca e morango.",
    precoBase: 15.5,
    imagem: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: true,
    permiteComplementos: true,
    tamanhos: [
      { nome: "300ml", preco: 15.5 },
      { nome: "500ml", preco: 19.9 },
      { nome: "700ml", preco: 25.5 }
    ]
  },
  {
    id: 4,
    categoria: "Açaí com Frutas",
    nome: "Açaí Tropical",
    descricao: "Açaí com banana, kiwi e manga para uma combinação refrescante.",
    precoBase: 17.0,
    imagem: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: true,
    permiteComplementos: true,
    tamanhos: [
      { nome: "300ml", preco: 17.0 },
      { nome: "500ml", preco: 21.5 },
      { nome: "700ml", preco: 27.9 }
    ]
  },
  {
    id: 5,
    categoria: "Açaí Especial",
    nome: "Açaí Especial Nutella",
    descricao: "Açaí com Nutella, leite condensado e granola crocante.",
    precoBase: 18.5,
    imagem: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: true,
    permiteComplementos: true,
    tamanhos: [
      { nome: "300ml", preco: 18.5 },
      { nome: "500ml", preco: 23.9 },
      { nome: "700ml", preco: 29.9 }
    ]
  },
  {
    id: 6,
    categoria: "Açaí Especial",
    nome: "Açaí Supremo",
    descricao: "Açaí com frutas, paçoca, leite em pó e cobertura especial.",
    precoBase: 19.5,
    imagem: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: true,
    permiteComplementos: true,
    tamanhos: [
      { nome: "300ml", preco: 19.5 },
      { nome: "500ml", preco: 24.9 },
      { nome: "700ml", preco: 31.5 }
    ]
  },
  {
    id: 7,
    categoria: "Bebidas",
    nome: "Refrigerante Lata",
    descricao: "Bebida gelada para acompanhar seu pedido.",
    precoBase: 6.0,
    imagem: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: false,
    permiteComplementos: false,
    tamanhos: []
  },
  {
    id: 8,
    categoria: "Bebidas",
    nome: "Suco Natural",
    descricao: "Suco natural refrescante em sabores variados.",
    precoBase: 8.0,
    imagem: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: false,
    permiteComplementos: false,
    tamanhos: []
  },
  {
    id: 9,
    categoria: "Complementos",
    nome: "Granola Extra",
    descricao: "Porção extra de granola crocante.",
    precoBase: 2.5,
    imagem: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: false,
    permiteComplementos: false,
    tamanhos: []
  },
  {
    id: 10,
    categoria: "Complementos",
    nome: "Leite Condensado Extra",
    descricao: "Adicional de leite condensado para deixar seu pedido ainda melhor.",
    precoBase: 3.0,
    imagem: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=800&q=80",
    permiteTamanho: false,
    permiteComplementos: false,
    tamanhos: []
  }
];

const complementosDisponiveis = [
  { nome: "Granola", preco: 2.5 },
  { nome: "Leite condensado", preco: 3.0 },
  { nome: "Banana", preco: 2.0 },
  { nome: "Morango", preco: 3.5 },
  { nome: "Leite em pó", preco: 2.5 },
  { nome: "Paçoca", preco: 2.0 },
  { nome: "Nutella", preco: 4.0 },
  { nome: "Mel", preco: 2.5 }
];

/* ==========================================
   ELEMENTOS
========================================== */
const listaProdutos = document.getElementById("listaProdutos");
const filtrosCategorias = document.getElementById("filtrosCategorias");

const modalProduto = document.getElementById("modalProduto");
const fecharModalBtn = document.getElementById("fecharModalBtn");
const fecharModalOverlay = document.getElementById("fecharModalOverlay");
const formPedido = document.getElementById("formPedido");

const modalImagem = document.getElementById("modalImagem");
const modalCategoria = document.getElementById("modalCategoria");
const modalNome = document.getElementById("modalNome");
const modalDescricao = document.getElementById("modalDescricao");
const modalPreco = document.getElementById("modalPreco");

const campoTamanho = document.getElementById("campoTamanho");
const tamanhoSelect = document.getElementById("tamanho");
const campoComplementos = document.getElementById("campoComplementos");
const listaComplementos = document.getElementById("listaComplementos");

const quantidadeInput = document.getElementById("quantidade");
const aumentarQtd = document.getElementById("aumentarQtd");
const diminuirQtd = document.getElementById("diminuirQtd");

const carrinhoLista = document.getElementById("carrinhoLista");
const resumoItens = document.getElementById("resumoItens");
const resumoTotal = document.getElementById("resumoTotal");
const btnWhatsApp = document.getElementById("btnWhatsApp");
const btnLimparCarrinho = document.getElementById("btnLimparCarrinho");

const btnAbrirPainel = document.getElementById("btnAbrirPainel");
const modalPainel = document.getElementById("modalPainel");
const fecharPainelBtn = document.getElementById("fecharPainelBtn");
const fecharPainelOverlay = document.getElementById("fecharPainelOverlay");
const painelProdutos = document.getElementById("painelProdutos");

/* ==========================================
   ESTADO
========================================== */
let produtoSelecionado = null;
let carrinho = carregarCarrinho();
let categoriaAtual = "todos";

/* ==========================================
   FUNÇÕES AUXILIARES
========================================== */
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function salvarCarrinho() {
  localStorage.setItem(carrinhoStorageKey, JSON.stringify(carrinho));
}

function carregarCarrinho() {
  const dados = localStorage.getItem(carrinhoStorageKey);
  return dados ? JSON.parse(dados) : [];
}

function carregarImagensCustomizadas() {
  const dados = localStorage.getItem(imagensStorageKey);
  return dados ? JSON.parse(dados) : {};
}

function salvarImagensCustomizadas(dados) {
  localStorage.setItem(imagensStorageKey, JSON.stringify(dados));
}

function obterImagemProduto(produto) {
  const imagensCustomizadas = carregarImagensCustomizadas();
  return imagensCustomizadas[produto.id] || produto.imagem;
}

function calcularTotalCarrinho() {
  return carrinho.reduce((total, item) => total + item.subtotal, 0);
}

function calcularQuantidadeItensCarrinho() {
  return carrinho.reduce((total, item) => total + item.quantidade, 0);
}

/* ==========================================
   PRODUTOS
========================================== */
function renderizarProdutos(categoria = "todos") {
  categoriaAtual = categoria;
  const produtosFiltrados =
    categoria === "todos"
      ? produtos
      : produtos.filter((produto) => produto.categoria === categoria);

  listaProdutos.innerHTML = "";

  produtosFiltrados.forEach((produto) => {
    const imagemAtual = obterImagemProduto(produto);

    const card = document.createElement("article");
    card.className = "produto-card";

    card.innerHTML = `
      <div class="produto-imagem">
        <img src="${imagemAtual}" alt="${produto.nome}">
      </div>
      <div class="produto-info">
        <span class="produto-categoria">${produto.categoria}</span>
        <h3>${produto.nome}</h3>
        <p>${produto.descricao}</p>
        <div class="produto-rodape">
          <span class="produto-preco">${formatarMoeda(produto.precoBase)}</span>
          <button class="btn-card" data-id="${produto.id}">Montar</button>
        </div>
      </div>
    `;

    listaProdutos.appendChild(card);
  });

  const botoesMontar = document.querySelectorAll(".btn-card");
  botoesMontar.forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.dataset.id);
      abrirModalProduto(id);
    });
  });
}

/* ==========================================
   FILTROS
========================================== */
filtrosCategorias.addEventListener("click", (event) => {
  if (event.target.classList.contains("filtro-btn")) {
    document.querySelectorAll(".filtro-btn").forEach((btn) => btn.classList.remove("ativo"));
    event.target.classList.add("ativo");

    const categoria = event.target.dataset.categoria;
    renderizarProdutos(categoria);
  }
});

/* ==========================================
   MODAL PRODUTO
========================================== */
function abrirModalProduto(id) {
  produtoSelecionado = produtos.find((produto) => produto.id === id);
  if (!produtoSelecionado) return;

  modalImagem.src = obterImagemProduto(produtoSelecionado);
  modalImagem.alt = produtoSelecionado.nome;
  modalCategoria.textContent = produtoSelecionado.categoria;
  modalNome.textContent = produtoSelecionado.nome;
  modalDescricao.textContent = produtoSelecionado.descricao;

  quantidadeInput.value = 1;

  if (produtoSelecionado.permiteTamanho) {
    campoTamanho.style.display = "block";
    tamanhoSelect.innerHTML = "";

    produtoSelecionado.tamanhos.forEach((tamanho) => {
      const option = document.createElement("option");
      option.value = tamanho.nome;
      option.dataset.preco = tamanho.preco;
      option.textContent = `${tamanho.nome} - ${formatarMoeda(tamanho.preco)}`;
      tamanhoSelect.appendChild(option);
    });

    modalPreco.textContent = formatarMoeda(produtoSelecionado.tamanhos[0].preco);
  } else {
    campoTamanho.style.display = "none";
    modalPreco.textContent = formatarMoeda(produtoSelecionado.precoBase);
  }

  if (produtoSelecionado.permiteComplementos) {
    campoComplementos.style.display = "block";
    listaComplementos.innerHTML = "";

    complementosDisponiveis.forEach((complemento, index) => {
      const item = document.createElement("label");
      item.className = "checkbox-item";
      item.innerHTML = `
        <input type="checkbox" value="${complemento.nome}" data-preco="${complemento.preco}" id="comp-${index}">
        <span>${complemento.nome} (+${formatarMoeda(complemento.preco)})</span>
      `;
      listaComplementos.appendChild(item);
    });
  } else {
    campoComplementos.style.display = "none";
    listaComplementos.innerHTML = "";
  }

  modalProduto.classList.add("ativo");
  document.body.style.overflow = "hidden";
}

function fecharModalProduto() {
  modalProduto.classList.remove("ativo");
  document.body.style.overflow = "auto";
  produtoSelecionado = null;
}

fecharModalBtn.addEventListener("click", fecharModalProduto);
fecharModalOverlay.addEventListener("click", fecharModalProduto);

tamanhoSelect.addEventListener("change", () => {
  const opcaoSelecionada = tamanhoSelect.selectedOptions[0];
  const preco = Number(opcaoSelecionada.dataset.preco);
  modalPreco.textContent = formatarMoeda(preco);
});

aumentarQtd.addEventListener("click", () => {
  quantidadeInput.value = Number(quantidadeInput.value) + 1;
});

diminuirQtd.addEventListener("click", () => {
  const valorAtual = Number(quantidadeInput.value);
  if (valorAtual > 1) {
    quantidadeInput.value = valorAtual - 1;
  }
});

/* ==========================================
   ADICIONAR AO CARRINHO
========================================== */
formPedido.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!produtoSelecionado) return;

  const quantidade = Math.max(1, Number(quantidadeInput.value) || 1);

  let tamanho = "Não se aplica";
  let precoBaseSelecionado = produtoSelecionado.precoBase;

  if (produtoSelecionado.permiteTamanho) {
    const opcaoSelecionada = tamanhoSelect.selectedOptions[0];
    tamanho = opcaoSelecionada.value;
    precoBaseSelecionado = Number(opcaoSelecionada.dataset.preco);
  }

  let complementosSelecionados = [];
  let totalComplementos = 0;

  if (produtoSelecionado.permiteComplementos) {
    const checkboxes = listaComplementos.querySelectorAll("input[type='checkbox']:checked");

    checkboxes.forEach((checkbox) => {
      const nome = checkbox.value;
      const preco = Number(checkbox.dataset.preco);

      complementosSelecionados.push({ nome, preco });
      totalComplementos += preco;
    });
  }

  const precoUnitario = precoBaseSelecionado + totalComplementos;
  const subtotal = precoUnitario * quantidade;

  const itemCarrinho = {
    id: Date.now(),
    produtoId: produtoSelecionado.id,
    imagem: obterImagemProduto(produtoSelecionado),
    nome: produtoSelecionado.nome,
    categoria: produtoSelecionado.categoria,
    tamanho,
    complementos: complementosSelecionados,
    quantidade,
    precoUnitario,
    subtotal
  };

  carrinho.push(itemCarrinho);
  salvarCarrinho();
  renderizarCarrinho();
  fecharModalProduto();

  alert("Item adicionado ao pedido com sucesso.");
});

/* ==========================================
   CARRINHO
========================================== */
function renderizarCarrinho() {
  carrinhoLista.innerHTML = "";

  if (carrinho.length === 0) {
    carrinhoLista.innerHTML = `
      <div class="carrinho-vazio">
        <h3>Seu carrinho está vazio</h3>
        <p>Adicione itens do cardápio para montar seu pedido.</p>
      </div>
    `;
  } else {
    carrinho.forEach((item) => {
      const textoComplementos =
        item.complementos.length > 0
          ? item.complementos.map((c) => c.nome).join(", ")
          : "Nenhum";

      const div = document.createElement("div");
      div.className = "item-carrinho";

      div.innerHTML = `
        <img src="${item.imagem}" alt="${item.nome}">
        <div>
          <h4>${item.nome}</h4>
          <p><strong>Tamanho:</strong> ${item.tamanho}</p>
          <p><strong>Complementos:</strong> ${textoComplementos}</p>
          <p><strong>Quantidade:</strong> ${item.quantidade}</p>
          <p class="item-preco">Subtotal: ${formatarMoeda(item.subtotal)}</p>
        </div>
        <div class="item-acoes">
          <button class="btn-remover" data-id="${item.id}">Remover</button>
        </div>
      `;

      carrinhoLista.appendChild(div);
    });
  }

  resumoItens.textContent = calcularQuantidadeItensCarrinho();
  resumoTotal.textContent = formatarMoeda(calcularTotalCarrinho());

  const botoesRemover = document.querySelectorAll(".btn-remover");
  botoesRemover.forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.dataset.id);
      removerItemCarrinho(id);
    });
  });
}

function removerItemCarrinho(id) {
  carrinho = carrinho.filter((item) => item.id !== id);
  salvarCarrinho();
  renderizarCarrinho();
}

btnLimparCarrinho.addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("O carrinho já está vazio.");
    return;
  }

  const confirmar = confirm("Deseja realmente limpar o carrinho?");
  if (confirmar) {
    carrinho = [];
    salvarCarrinho();
    renderizarCarrinho();
  }
});

/* ==========================================
   WHATSAPP
========================================== */
function gerarMensagemWhatsApp() {
  if (carrinho.length === 0) return "";

  let mensagem = "Olá! Gostaria de fazer o seguinte pedido:%0A%0A";
  mensagem += "Pedido:%0A";

  carrinho.forEach((item, index) => {
    const complementos =
      item.complementos.length > 0
        ? item.complementos.map((c) => c.nome).join(", ")
        : "Nenhum";

    mensagem += `- Produto: ${item.nome}%0A`;
    mensagem += `- Tamanho: ${item.tamanho}%0A`;
    mensagem += `- Complementos: ${complementos}%0A`;
    mensagem += `- Quantidade: ${item.quantidade}%0A`;
    mensagem += `- Subtotal: ${formatarMoeda(item.subtotal)}%0A`;

    if (index < carrinho.length - 1) {
      mensagem += `%0A`;
    }
  });

  mensagem += `%0ATotal: ${formatarMoeda(calcularTotalCarrinho())}`;
  return mensagem;
}

btnWhatsApp.addEventListener("click", () => {
  if (carrinho.length === 0) {
    alert("Adicione itens ao carrinho antes de enviar o pedido.");
    return;
  }

  const mensagem = gerarMensagemWhatsApp();
  const link = `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;
  window.open(link, "_blank");
});

/* ==========================================
   PAINEL DE FOTOS
========================================== */
function abrirPainel() {
  renderizarPainelFotos();
  modalPainel.classList.add("ativo");
  document.body.style.overflow = "hidden";
}

function fecharPainel() {
  modalPainel.classList.remove("ativo");
  document.body.style.overflow = "auto";
}

btnAbrirPainel.addEventListener("click", abrirPainel);
fecharPainelBtn.addEventListener("click", fecharPainel);
fecharPainelOverlay.addEventListener("click", fecharPainel);

function renderizarPainelFotos() {
  painelProdutos.innerHTML = "";

  produtos.forEach((produto) => {
    const imagemAtual = obterImagemProduto(produto);

    const card = document.createElement("div");
    card.className = "painel-card";

    card.innerHTML = `
      <img src="${imagemAtual}" alt="${produto.nome}" id="preview-${produto.id}">
      <h4>${produto.nome}</h4>
      <p>${produto.categoria}</p>

      <div class="painel-acoes">
        <input type="file" accept="image/*" id="upload-${produto.id}">
        <button class="btn btn-principal" data-salvar="${produto.id}">Salvar nova foto</button>
        <button class="btn-restaurar" data-restaurar="${produto.id}">Restaurar original</button>
      </div>
    `;

    painelProdutos.appendChild(card);
  });

  configurarUploadsPainel();
}

function configurarUploadsPainel() {
  const botoesSalvar = document.querySelectorAll("[data-salvar]");
  const botoesRestaurar = document.querySelectorAll("[data-restaurar]");

  botoesSalvar.forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.dataset.salvar);
      const input = document.getElementById(`upload-${id}`);
      const arquivo = input.files[0];

      if (!arquivo) {
        alert("Selecione uma imagem antes de salvar.");
        return;
      }

      const reader = new FileReader();

      reader.onload = function (evento) {
        const base64 = evento.target.result;
        const imagensCustomizadas = carregarImagensCustomizadas();

        imagensCustomizadas[id] = base64;
        salvarImagensCustomizadas(imagensCustomizadas);

        atualizarProdutoNoSite();
        alert("Foto atualizada com sucesso.");
      };

      reader.readAsDataURL(arquivo);
    });
  });

  botoesRestaurar.forEach((botao) => {
    botao.addEventListener("click", () => {
      const id = Number(botao.dataset.restaurar);
      const imagensCustomizadas = carregarImagensCustomizadas();

      delete imagensCustomizadas[id];
      salvarImagensCustomizadas(imagensCustomizadas);

      atualizarProdutoNoSite();
      alert("Imagem original restaurada.");
    });
  });
}

function atualizarProdutoNoSite() {
  renderizarProdutos(categoriaAtual);
  renderizarCarrinho();
  renderizarPainelFotos();

  if (produtoSelecionado) {
    modalImagem.src = obterImagemProduto(produtoSelecionado);
  }

  atualizarImagensNoCarrinho();
}

function atualizarImagensNoCarrinho() {
  carrinho = carrinho.map((item) => {
    const produto = produtos.find((p) => p.id === item.produtoId);

    if (produto) {
      return {
        ...item,
        imagem: obterImagemProduto(produto)
      };
    }

    return item;
  });

  salvarCarrinho();
  renderizarCarrinho();
}

/* ==========================================
   TECLA ESC
========================================== */
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    fecharModalProduto();
    fecharPainel();
  }
});

/* ==========================================
   INICIALIZAÇÃO
========================================== */
renderizarProdutos();
renderizarCarrinho();