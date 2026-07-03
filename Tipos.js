    let musica = 'Rock';
    const nome = 'Flávio';
    let casado = true;
    let idade = 21;
    let pessoa = { nome: 'Flávio', idade: 21, cidade: 'Parnamirim' };
    let conta = [67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80];
    let value = '42'

console.log     (``);
console.log     (`Iniciando o programa...`);
console.log     (``);

console.log     (`Sem conversão: ${value} + 8 = ${value + 8} `);
console.log     (`Com o número convertido: " ${value} " + 8 = ${(Number(value)) + 8}`);
console.log     (``);

console.log     (`${musica}, porra!`);

console.log     (``);

console.log     (`a variável > musica < é do tipo > ${typeof(musica)} <`);
console.log     (`a variável > nome < é do tipo > ${typeof(nome)} <`);
console.log     (`a variável > casado < é do tipo > ${typeof(casado)} <`);
console.log     (`a variável > idade < é do tipo > ${typeof(idade)} <`);
console.log     (`a variável > pessoa < é do tipo > ${typeof(pessoa)} <`);

console.log     (``);

console.log     (`contando de 67 a 80: ${conta.join(' -->  ')}`);
