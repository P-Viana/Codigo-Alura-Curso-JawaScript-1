const notaPrimeiroBi = 8;
const notaSegundoBi = 6.3;
const notaTerceiroBi = 7.5;
const notaQuartoBi = 8.3;

let media = (notaPrimeiroBi + notaSegundoBi + notaTerceiroBi + notaQuartoBi) / 4;

if (media > 7) {
    media += media * 0.1;
}

console.log('Sua média é ' + media.toFixed(2));