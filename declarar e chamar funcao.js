function bemvindo (nome) {
    console.log(`Seja Bem-vindo(a) ${nome}!`);
}
bemvindo('Flávio');

function soma (val1, val2) {
    console.log(`Resultado: ${val1 + val2}`);
}
soma(2, 10);

console.log('----------------------');

function calcular(valor1, valor2, operacao) {
    switch (operacao) {
        case '+':
            console.log(`> Resultado: 0${valor1 + valor2}`); break;
        case '-':
            console.log(`> Resultado: 0${valor1 - valor2}`); break;
        case '*':
            console.log(`> Resultado: 0${valor1 * valor2}`); break;
        case '/':
            console.log(`> Resultado: 0${valor1 / valor2}`); break;
        default:
            console.log('Operação inválida! Informe apenas: "+", "-", "*" OU "/"'); break;
    }
}
   
calcular(10, 5, '/');
calcular(10, 5, '*');
calcular(10, 5, '-');
calcular(10, 5, '+');

console.log('----------------------');
console.log(``);

function dobro(n) {
    return n * 2;
}
let resultado = dobro(5);
console.log(`> Dobro de 5: ${resultado}`);  

console.log('----------------------');
console.log(``);

let cidade =  `Natal`;
let nome = `Maria`;
function mostrarInfo(){
    let nome = `Maria`;

    console.log(cidade);
    console.log(nome);
} 

console.log(`${cidade}`);
console.log(`${nome}`);


