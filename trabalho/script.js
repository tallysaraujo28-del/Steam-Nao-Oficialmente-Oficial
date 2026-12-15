const proximo = document.querySelector(".proximo")

const anterior = document.querySelector('.anterior')

const cards = document.querySelectorAll('.card')

const carrossel = document.querySelector('.carrossel-cards')

let indice = 0

function carrotrans() {
    carrossel.style.transform = `translateX(${indice * - 100}%)`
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

