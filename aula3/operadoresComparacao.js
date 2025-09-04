// === (igual a) compara o conteúdo e o tipo, além do valor
// == (igual a, porém piorado em relação a ===) compara o valor
const estaAprovado = true;

if (estaAprovado === true) {
    console.log("Parabéns, boas férias para você!");
}
if ('0' == 0) {
    console.log("Passou na comparação!");
}
else{
    console.log("Não passou na comparação!");
}

//condição ?      caso 'true'    :     caso 'false'
const valor = 100;
valor < 50 ? 'valor insuficiente' : 'valor suficiente';