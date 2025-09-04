// Transforma uma declaração de função em uma expressão de Função
// Dessa maneira o valor da variavel é a função
const estudanteReprovou = function (notaFinal, faltas){
    if (notaFinal < 7 && faltas > 4) {
        return true;
    }
    else{
        return false;
    }
}

console.log(estudanteReprovou(6, 5));
console.log(estudanteReprovou(10, 2));