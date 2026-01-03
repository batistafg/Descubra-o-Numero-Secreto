let listaNSorteado = [];
let LimiteLista = 4
let nSecreto = gerarNumeroAleatorio();
let tentativas = 1;
function gerarNumeroAleatorio(){
   let nEscolhido = parseInt(Math.random()* LimiteLista + 1 );
   let quantidadesElementosLista = listaNSorteado.length;
   if (quantidadesElementosLista == LimiteLista){
    listaNSorteado = [];
   }
   if (listaNSorteado.includes(nEscolhido)) {
    return gerarNumeroAleatorio();
   }else {
    listaNSorteado.push(nEscolhido);
    console.log(listaNSorteado);
    return nEscolhido;
   }
}
function exibirTexoTela(tag, texto){
    let telaTex = document.querySelector(tag);
    telaTex.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2})
}
    exibirTexoTela('h1', 'Jogo Do Numero Secreto');
    exibirTexoTela('p', `Escolha um Numero de 0 a ${LimiteLista}`);
function verificarChute(){
    let chute = document.querySelector('input').value;
    if (chute == nSecreto) {
        exibirTexoTela('h1', 'Acertou');
        let palavratentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = (`parabens voce acertou com ${tentativas} ${palavratentativa}`);
        exibirTexoTela('p',mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if (chute > nSecreto){
            exibirTexoTela('p','O numero Secreto é menor');
        }else{
            exibirTexoTela('p', 'O numero secreto é maior');
        }
        tentativas++
        limparTudo();
    } 
}
function limparTudo(){
    chute = document.querySelector('input');
    chute.value = '';
}
function mensagemInicial (){
    exibirTexoTela('h1', 'Jogo Do Numero Secreto');
    exibirTexoTela('p', 'Escolha um Numero de 0 a 10');
}
function reiniciarJogo(){
    mensagemInicial();
    limparTudo();
    nSecreto = gerarNumeroAleatorio();
    tentativas = 1;
}