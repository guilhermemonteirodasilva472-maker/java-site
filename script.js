const produto = document.createElement("div");

const nome = document.createElement("h2");
nome.textContent = "Caneca Geek";

const descricao = document.createElement("p");
descricao.textContent = "Caneca personalizada para café ou chá.";

const preco = document.createElement("p");
preco.textContent = "Preço: R$ 29,90";

produto.appendChild(nome);
produto.appendChild(descricao);
produto.appendChild(preco);

document.body.appendChild(produto);