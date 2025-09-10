alert('Boas vindas ao jogo do número secreto!');

let numeroMaximo = 5000;
//Especificações do número secreto e frase inicial
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto)
let chute;
let tentativas = 1;

//enquanto chute não for igual ao numero secreto
while(chute != numeroSecreto){
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);

    //Se o chute for igual ao número secreto = Mensagem de acerto ou erro do número
    if (chute == numeroSecreto) {
        break;
    } else {
        if (chute > numeroSecreto) {
            alert(`O Número secreto é menor do que ${chute}`);
        } else {
            alert(`O Número secreto é maior do que ${chute}`);
        }
        tentativas++;
    }
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Isso ai! você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}`);
/* if (tentativas > 1){
alert(`Isso ai! você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativas`);
} else {
    alert(`Isso ai! você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativa`);

} */