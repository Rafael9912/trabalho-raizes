const lista =
document.getElementById(
"listaProdutos"
);
const unidade =
document.getElementById(
"unidade"
);
function carregarProdutos(){
lista.innerHTML = "";
let produtos =
cardapios[unidade.value];
produtos.forEach(item=>{
lista.innerHTML += `
<div class="card">
<h3>${item.nome}</h3>
<p>
${item.descricao}
</p>
<strong>
R$ ${item.preco.toFixed(2)}
</strong>
<br><br>
<button
onclick="adicionar(${item.id})">
Adicionar ao Carrinho
</button>
</div>

`;
});
}
function adicionar(id){
let carrinho =
JSON.parse(
localStorage.getItem("carrinho")
) || [];
carrinho.push(id);
localStorage.setItem(
"carrinho",
JSON.stringify(carrinho)
);
alert("Item adicionado!");
}
carregarProdutos();
unidade.addEventListener(
"change",
carregarProdutos
);