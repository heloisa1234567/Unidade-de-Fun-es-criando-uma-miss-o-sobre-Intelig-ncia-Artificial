const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Se vocẽ recebece uma oportunidade de estudar fora do país, você iria?",
        alternativas: [
            {
                texto: "Sim, com toda certeza!",
                afirmacao: "afirmação"
            },
            {
                texto: "Não!",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Vocẽ pretende estudas mais depois de teminaro colégio?",
        alternativas: [
            {
                texto: "Sim, pretendo fazer curos, faculdade!.",
                afirmacao: "afirmação"
            },
            {
                texto: "Não quero nem saber de estudar futuramente!.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Você se cosidera uma pessoa estudiosa?",
        alternativas: [
            {
                texto: "Sim",
                afirmacao: "afirmação"
            },
            {
                texto: "Não.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Você acha que estudar é importante?",
        alternativas: [
            {
                texto: "Sim, hoje em dia se você não tiver etudo não consegue trabalhar em lugar nenhum!.",
                afirmacao: "afirmação"
            },
            {
                texto: "Não. estudar é uma perda de tempo, não serve pra nada!.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Você pretende fazer o que depois de terminar o colégio? ",
        alternativas: [
            {
                texto: "EStudar, me formar, trabalhar.",
                afirmacao: "afirmação"
            },
            {
                texto: "Apenas trabalhar.",
                afirmacao: "afirmação"
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2026...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
