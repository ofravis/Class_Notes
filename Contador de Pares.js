//usar if + for + push
let numeros = [2,4,5,7,8,9,12,6];

for (let i = 0; i < 20; i++) {
    if (numeros[i] % 2 == 0) {
        console.log(numeros[i]);
    }
}

console.log('----------------------');
console.log('    -------------   ');

let qtdpares = 0;
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 == 0) {
        qtdpares++;
    }
}
console.log('Quantidade de números pares: ' + qtdpares);
