// Crie uma função que receba o nome de uma pessoa como argumento e retorne uma saudação personalizada.
//  Em seguida, chame a função e exiba a saudação no console.

function saudacao(nome){
return `Faaala comigo, ${nome} meu amigo!`
}
console.log(saudacao("Xisto"));
// Crie uma função que receba a idade de uma pessoa e retorne se ela é maior de idade (idade >= 18).
//  Imprima o resultado no console.

const maiorDeIdade = function(idade){
    if (idade >= 18) {
        return "Você é maior de idade! Bem vindo ao clube!";
    }
    else{
        return "Você é menor de idade! Volte para casa!";
    }
}
console.log(maiorDeIdade(18));
console.log(maiorDeIdade(17));

// Crie uma função que receba uma string e verifique se é um palíndromo (uma palavra que é lida da
//  mesma forma de trás para frente) utilizando o método de string reverse(). Retorne true se for
//  um palíndromo e false caso contrário. Imprima o resultado no console.

function palindromo(palavra) {
    // split = transforma a palavra em um array de caracteres
    // reverse = inverte os elementos do array
    // join = junta tudo de novo em uma string
    const invertida = palavra.split('').reverse().join('');
    if (invertida === palavra) {
        return "A palavra é um palíndromo!";
    }
    else{
        return "A palavra não é um palíndromo!";
    }
}
console.log(palindromo("arara"));
console.log(palindromo("cachorro"));
console.log(palindromo("ovo"));

// Crie uma função que receba três números como parâmetros e determine qual é o maior entre eles.
//  Utilize estruturas condicionais (if, else) para comparar os valores e determinar o maior. 
// Imprima o maior valor no console.

// Crie uma arrow function chamada calculaPotencia que receba dois parâmetros: a base e o expoente.
//  A função deve calcular a potência da base elevada ao expoente e retornar o resultado.
