function cadastrar(){

let nome =
document.getElementById("nome").value;
let email =
document.getElementById("novoEmail").value;
let senha =
document.getElementById("novaSenha").value;
let lgpd =
document.getElementById("lgpd");
if(nome == "" || email == "" || senha == ""){
alert("Preencha todos os campos");
return;
}
if(!lgpd.checked){
alert("Você precisa aceitar a LGPD");
return;
}
let usuario = {
nome:nome,
email:email,
senha:senha
};
localStorage.setItem(
"usuario",
JSON.stringify(usuario)
);
alert("Cadastro realizado com sucesso!");
window.location =
"index.html";
}
function entrar(){
let email =
document.getElementById("email").value;
let senha =
document.getElementById("senha").value;
let usuario =
JSON.parse(
localStorage.getItem("usuario")
);
if(!usuario){
alert("Nenhum usuário cadastrado");
return;
}
if(
email === usuario.email &&
senha === usuario.senha
){
window.location =
"home.html";
}
else{
alert("E-mail ou senha inválidos");
}
}