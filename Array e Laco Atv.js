let tarefas = ['Verde', 'Vermelho', 'Azul', 'Roxo', 'Rosa'];

for (let i = 0; i < tarefas.length; i++) {
console.log(`   ${i + 1}. ${tarefas[i]}`);
}

console.log('----------------------');

for (let tarefa of tarefas) {
    console.log(`   ${tarefas.indexOf(tarefa) + 1}. ${tarefa}`);
}

console.log('----------------------');

console.log('Existencia da tarefa "Azul": ' + tarefas.includes('Azul'));
console.log('Índice da tarefa "Azul": ' + (tarefas.indexOf('Azul') +"0", + 1));

console.log('----------------------');

tarefas.push('Laranja');
console.log('Quantidade de tarefas: ' + `${tarefas.length}`);

console.log('----------------------');

console.log('Tarefa removida: ' + tarefas.pop());
console.log('Quantidade de tarefas após pop: ' + tarefas.length);

console.log('----------------------');

let tamanhotarefa = 3;

console.log(`Tarefas com mais de ${tamanhotarefa} caracteres:`);
console.log(` `);
for(let tarefa of tarefas) {
    if (tarefa.length > tamanhotarefa + 1) {
        console.log(`Tarefa: ${tarefa} - Tamanho: ${tarefa.length} caracteres`);
    }
    else {
        console.log(` `);
        break;
    }
}
