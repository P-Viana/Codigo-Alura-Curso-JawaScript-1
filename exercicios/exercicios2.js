// Crie uma variável contendo uma frase. Em seguida, exiba no console o comprimento da frase e a mesma 
// frase com letras maiúsculas.

const frase = "Aqui temos uma frase!";
console.log(frase.length + " é o tamanho da frase!");
console.log(frase.toUpperCase() + "\n");
// Declare duas variáveis, uma inicializada com valor null e outra que não recebe atribuição
//  (resultando em undefined). Exiba os valores no console.

const nulo = null;
let indefinida;

console.log(nulo, indefinida + "\n");
// Crie 3 variáveis de tipos diferentes, utilize template strings para combinar os diferentes tipos
//  de dados (number, string, boolean) em uma única string e exiba o resultado no console.

const numeroDeMatricula = 22302700;
const nomeAluno = "Pedro";
const aprovado = true;
if (aprovado === true) {
    console.log(`O aluno ${nomeAluno}, numero de maticula ${numeroDeMatricula}, foi aprovado! ${aprovado}\n`);

}else{
    console.log(`O aluno ${nomeAluno}, numero de maticula ${numeroDeMatricula}, foi reprovado! ${aprovado}\n`);
}
// Crie uma variável numérica e uma string. Faça a conversão da variável numérica para string e da
//  string para número. Exiba os tipos de dados resultantes no console.

const numero = 22302700;
console.log(numero.toString());
const string = "22302700";
console.log(parseInt(string));
console.log("\n");
// Crie uma variável com uma string e utilize métodos de manipulação de strings, como toUpperCase,
//  toLowerCase, slice ou outros, para modificar a string original. Exiba os resultados finais no
//  console.

const nome = "Pedro";
const nomeGritado = nome.toUpperCase();
const nomeMinusculo = nome.toLowerCase();
console.log(nome, nomeGritado, nomeMinusculo);