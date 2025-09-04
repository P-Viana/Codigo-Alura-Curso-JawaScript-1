// OU ou OR ==> ||
// E ou END ==> &&
// NÃO ou NOT ==> !
// Truthy quando o valor é retornado como verdadeiro
// Falsy quando o valor é retornado como falso

let notaFinal = 7;
const faltas = 1;
const advertencias = 0;

if (notaFinal < 7 || faltas > 4) {
    console.log('Reprovado, baixou a nota ou faltou muito!');
}
else if (notaFinal >= 7) {
    console.log('Aprovado!');
}
if (faltas <= 2 && !advertencias) {
    notaFinal = notaFinal * 1.1;
    console.log('A nota final é ' + notaFinal.toFixed(2));
}
else{
    console.log('A nota final é ' + notaFinal.toFixed(2));
}