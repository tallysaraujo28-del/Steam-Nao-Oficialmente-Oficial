const proximo = document.querySelector('.destaques__setor--proximo')

const anterior = document.querySelector('.destaques__setor--anterior')

const cards = document.querySelectorAll('.card')

const carrossel = document.querySelector('.destaques__cards')

const indicadores = document.querySelectorAll('.indicador')

let indice = 0

function atualizarind() {
    indicadores.forEach((botao) => {
        botao.classList.remove('ativo')
    })
    indicadores[indice].classList.add('ativo')
}

function carrotrans() {
    carrossel.style.transform = `translateX(${indice * - 100}%)`

    atualizarind()
}

proximo.addEventListener('click', () => {
    if (indice < cards.length - 1){
        indice += 1
    }
    else{
        indice = 0
    }

    carrotrans()
})

anterior.addEventListener('click', () => {
    if (indice > 0){
        indice -= 1
    }
    else{
        indice = cards.length - 1
    }
    carrotrans()
})

indicadores.forEach((botao, posisao) => {
    botao.addEventListener('click', () => {
        indice = posisao

        carrotrans()
    })
})


// Página de suporte

const formulario = document.querySelector('#formulario-suporte');

const resposta = document.querySelector('#resposta-formulario');

if (formulario) {

    
    formulario.addEventListener('submit', (evento) => {

        evento.preventDefault();

        const nome = document.querySelector('#nome').value;

        resposta.textContent = `Obrigado, ${nome}! Sua mensagem foi registrada com sucesso.`;

        formulario.reset();

    });

}

