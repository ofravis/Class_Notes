let wday = 5;

switch (wday) {
    case 1:
        console.log("Domingo");
        console.log("fim de semana");
        break;
    case 2:
        console.log("Segunda-feira");
        console.log("Dia útil");
        break;
    case 3:
        console.log("Terça-feira");
        console.log("Dia útil");
        break;
    case 4:
        console.log("Quarta-feira");
        console.log("Dia útil");
        break;
    case 5:
        console.log("Quinta-feira");
        console.log("Dia útil");
        break;
    case 6:
        console.log("Sexta-feira");
        console.log("Dia útil");
        break;
    case 7:
        console.log("Sábado");
        console.log("Fim de semana");   
        break;
    default:
        console.log("Dia da semana inválido");

}

let usuario = 'user'
let email = 'user@example.com'
let perfil = 'admin'


if (perfil === "admin") {
    console.log('Desconto permitido');
}
    else{
    console.log('Sem desconto');
