//Crie variáveis que armazenem o valor do saldo, de depósito e de um saque de uma conta bancária,
//  depois realize operações de adição e subtração entre eles utilizando uma variável chamada operacao,
//  considerando a função de cada variável criada anteriormente. Exiba os resultados finais no console.

let saldo = 1000;
let deposito = 50;
let saque = 45;
let operacao = saldo + deposito - saque;
console.log(operacao + "\n");

//Crie uma variável numérica com um valor. Utilize um operador ternário para verificar se esse valor
//  é par ou ímpar. Exiba o resultado no console.

let valor = 2;
valor%2 === 0 ? console.log("Número Par!\n"): console.log("Número Ímpar!\n");

//Considere uma situação em que você está verificando se um usuário está logado e tem permissão
//  de administrador para acessar determinada funcionalidade. Utilize variáveis booleanas para simular
//  essas condições e use o operador AND para verificar se ambas são verdadeiras.

let logado = false;
let permissao = true;
if (logado === true && permissao === true) {
    console.log("Acesso liberado! Bem vindo Admin!\n");
}
else{
    console.log("Acesso negado! Quem você pensa que é?\n");
}

//Declare duas variáveis booleanas e use o operador OR para verificar se pelo menos uma delas é
//  verdadeira. Exiba o resultado no console.

let var1 = false;
let var2 = false;

if (var1 === true || var2 === true) {
    console.log("Pelo menos uma das variáveis é verdadeira!\n");
}
else{
    console.log("Nenhuma das variáveis é verdadeira!\n");
}

//Imagine um sistema que determina se um usuário tem idade suficiente para comprar o ingresso para 
// um show. Declare duas variáveis que determinem a idade mínima e qual a idade do usuário e utilize
//  estruturas condicionais (if, else) para determinar se o usuário pode realizar a compra.

let idadeMinima = 16;
let idadeUsuario = 17;

if (idadeMinima > idadeUsuario) {
    console.log("Usuário não pode comprar o ingresso! Cresça um pouco!\n");
}
else{
    console.log("Usuário pode comprar o ingresso!\n");
}
