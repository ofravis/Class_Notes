function bemvindo (nome) {
    console.log(`Seja Bem-vindo(a) ${nome}!`);
}
bemvindo('Flávio');
bemvindo('Maria');
bemvindo('Temis');

console.log('----------------------');

function media (nota1, nota2, nota3, nota4) {
    let media = (nota1 + nota2 + nota3 + nota4) / 4;
    console.log(`> A Média é: ${media}`);
}
media(7, 8, 9, 10);

console.log('----------------------');

function includes(item, lista) {
    return lista.includes(item);
}
let lista = ['A', 'B', 'C', 'D', 'E'];
let item = 'A';
    console.log(includes('B', lista));
    console.log(includes('F', lista)); 
    return lista.includes(item);

console.log('----------------------');

let palavras = ['charizard', 'pikachu', 'bulbasaur', 'squirtle', 'mewtwo'];
   for (let i = 0; i < palavras.length; i++) {
   console.log(`   ${i + 1}. ${palavras[i]}`);
}


let contapalavra = 2;

  console.log(`Palavras com mais de ${contapalavra} caracteres:`);
  console.log(` `);

for(let palavra of palavras) {
    if (palavra.length > contapalavra) {
        console.log(`Palavra: ${palavra} - Tamanho: ${palavra.length} caracteres`);
    }
    else {
        console.log(` `);
        break;
    }
}



