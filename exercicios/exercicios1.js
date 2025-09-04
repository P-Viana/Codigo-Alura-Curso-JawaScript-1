// 1)
let nome  = "Pedro";
let idade  = 17;
let estudante = true;

console.log(`Oi ${nome}! Eu tenho ${idade} anos e sou estudante? ${estudante}`);

// 2)
let primeiroNome = "Pedro";
let sobrenome = "Viana";
let nomeCompleto = primeiroNome + " " + sobrenome;
let nomeCompletoTemplate = `${primeiroNome} ${sobrenome}`;
console.log(nomeCompleto);
console.log(nomeCompletoTemplate);

// 3)
let numero = 1;
let time = "Cruzeiro";
let textoTime = `O ${time} é ${numero} do Brasil!`;
console.log(textoTime);

// 4)
let pais = "Brasil";
pais = "Portugal";
console.log(pais);

// 5)
var testeVar = "teste";
let testeLet = "teste";
if (1 > 0) {
    let testeLet = "Sucesso";
    let testeVar = "Sucesso";
    testeLet = "Sucesso";
    testeVar = "Sucesso";
    console.log(testeLet);
    console.log(testeVar);
}
testeLet = "Fracasso";
testeVar = "Fracasso";
console.log(testeLet);
console.log(testeVar);

// 6)
let chuva  = true;
if (chuva) {
    console.log("Leve um guarda-chuva");
}else{
    console.log("Fique tranquilo");
}
