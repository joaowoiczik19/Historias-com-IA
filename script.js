const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
    enunciado:
     "TheStone foi convidado para ir na casa de seu amigo Eulampio",
    alternativas: [
        "Voce foi!",
        "Voce nao foi!"]
},
{
    enunciado: "TheStone nao concorda com a decisao dos amigos em abrir a caixa empoeirada",
    alternativas: [
        "Eles decidem nao abrir",
        "Eles fazem TheStone mudar de ideia "
    ]
},
{
    enunciado: "",
    alternativas: [
        "",
        ""
    ]
},
{
    enunciado: "",
    alternativas: [
        "",
        ""
    ]
},

    ];

    let atual = 0;
    let perguntaAtual;
    let historiaFinal = "";

    function mostraPergunta() {
        if(atual >= perguntas.length){
            mostraResultado();
            return;
        }
        perguntaAtual = perguntas[atual];
        caixaPerguntas.textContent = perguntaAtual.enunciado;
        caixaAlternativas.textContent = "";
        mostraAlternativas();
    }

function mostraAlternativas() {
  for (const alternativa of perguntaAtual.alternativas) {
    const botaoAlternativas = document.createElement("button");
    botaoAlternativas.textContent = alternativa;
    botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
    caixaAlternativas.appendChild(botaoAlternativas);
  }
}

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal += afirmacoes + "";
        atual++;
        mostraPergunta();
}

function mostraResultado(){
    caixaPerguntas.textContent = "obrigado por jogar";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

    mostraPergunta();
