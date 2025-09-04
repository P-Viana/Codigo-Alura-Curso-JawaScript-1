// Função sem retorno
function exibirMensagem (nome){
    console.log("Bem vindo " + nome + " meu amigo!");
}
exibirMensagem("Artico");

// Função com retorno
function dividir(dividendo, divisor) {
 return dividendo / divisor;
}

const resultado = dividir(10, 5);
console.log(`o resultado é ${resultado}`);