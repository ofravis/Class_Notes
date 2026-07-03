let tarefas = [
    'Criar Login',
    'Dashboard',
    'Criar Painel'

   
];  
        console.log(' ');
        console.log('-->   Tarefas cadastradas:');
        console.log('--------------');
        console.log('00 - ' + tarefas[0]);
        console.log('--------------');
        console.log('01 - ' + tarefas[1]);
        console.log('--------------');
        console.log('02 - ' + tarefas[2]);
        console.log('--------------');
        if (tarefas.length > 0) {
            console.log('-->   Total de tarefas: 0' + tarefas.length);
        }
        else{
            console.log('-->   Nenhuma tarefa cadastrada');
        }

console.log('----------------------');

//para saber o último numero do array:
let ultimoIndice = tarefas.length - 1;
console.log('Última tarefa: 0' + ultimoIndice + ' - ' + tarefas[ultimoIndice]);
//ÍNDICES vao de 0 a n-1, onde n é o tamanho do array
//para saber o primeiro numero do array deve-se usar o índice 0, pois o primeiro elemento do array sempre será o índice 0.
let primeiroIndice = 0;
console.log('Primeira tarefa: 0' + primeiroIndice + ' - ' + tarefas[primeiroIndice]);

console.log('----------------------');
console.log('----------> Testes  <--------------');
console.log('');
 // teste

//------------------------------------------------
         let t = ['A', 'B'];
         t.push('C');
         console.log(t);

console.log('');
//------------------------------------------------
        let ben = ['A', 'B', 'C'];
        ben.pop();
        console.log(ben);

console.log('');
 //------------------------------------------------
       let taar = ['B', 'C'];
       taar.unshift('A');
       console.log(taar);

console.log('');
//------------------------------------------------
    let tarefas2 = ['Criar login', 'Criar Dashboard', 'Criar Painel'];
        tarefas2.indexOf('Criar login');
        tarefas2.indexOf('Criar Dashboard'); 
        tarefas2.indexOf('Criar login');

//----------------------------------
console.log('----------------------');
console.log(' ');

tarefas2.includes('Dashboard'); //true
tarefas2.includes('Não Existe'); //false

if (tarefas2.includes('Dashboard')) {
    console.log('A tarefa JÁ xiste');
} else {
    tarefas2.push('Dashboard');
    console.log('Tarefa adicionada com sucesso');
}