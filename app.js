// Jogo Numero Secreto com interação WEB;

let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = geraNumeroAleatorio();
console.log(numeroSecreto);
let tentativas = 1;

//Versão 2

mensagemInicial();

// Função - Trecho de código com alguma ação
function verificarChute() {
    let chute = document.querySelector('input').value;
//    console.log(chute == numeroSecreto);

    if (chute == numeroSecreto) {
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        // Exibe mensagem personalizada com Template String
        let mensagemTentativas = `Parabéns!!! Você descobriu o número secreto com ${tentativas} ${palavraTentativa}`;
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute('disabled');
    } else{
        if (chute > numeroSecreto){
            exibirTextoNaTela('p','O número secreto é menor. Tente outra vez!!!');
        } else{
            exibirTextoNaTela('p','O número secreto é maior. Tente outra vez!!!');
        }
        tentativas++;
        limparCampo();
    }
}

function geraNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidaDeElementosDaLista = listaDeNumerosSorteados.length;
    if (quantidaDeElementosDaLista == numeroLimite) {
        console.log(listaDeNumerosSorteados);
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return geraNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function mensagemInicial() {
    exibirTextoNaTela('h1','Jogo do Número Secreto');
    exibirTextoNaTela('p','Escolha um número entre 1 e 10    ');
}

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
 //   responsiveVoice.speak(texto,'Brazilian Portuguese Female',{rate: 1.2});
    falar(texto); // usando Web Speech API
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = geraNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    mensagemInicial();
    //document.getElementById("reiniciar").setAttribute('disabled',true);
    alternarBotao();
}

function alternarBotao() {
    const botao = document.getElementById("reiniciar");
    if (botao.disabled) {
      botao.disabled = false; // ativa
    } else {
      botao.disabled = true; // desativa
    }
  }

function falar(texto) {
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}