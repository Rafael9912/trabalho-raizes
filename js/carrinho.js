let carrinho =
JSON.parse(
localStorage.getItem("carrinho")
) || [];
let areaItens =
document.getElementById("itens");
let areaTotal =
document.getElementById("total");
let total = 0;
let todosProdutos = [];
Object.values(cardapios)
.forEach(lista=>{
todosProdutos =
todosProdutos.concat(lista);
});
carrinho.forEach(id=>{
let produto =
todosProdutos.find(
p => p.id === id
);
if(produto){
areaItens.innerHTML += `
<div class="item-carrinho">
${produto.nome}
- R$ ${produto.preco.toFixed(2)}
</div>
`;
total += produto.preco;
}
});
areaTotal.innerHTML =
"Total: R$ " +
total.toFixed(2);
function finalizarPedido(){
let pontos =
Math.floor(total);
if(total >= 50){
pontos =
pontos * 2;
}
localStorage.setItem(
"pontos",
pontos
);
localStorage.setItem(
"valorPedido",
total.toFixed(2)
);
window.location =
"pagamento.html";
}