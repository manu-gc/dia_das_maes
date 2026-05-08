const listaFrases = [
    "✨ Eu e mãe no shopping ✨",
    "🌸 Festa junina na escola 🌸",
    "💖 Tirando foto no snapchat 💖",
    "🌷 Foto na creche 🌷",
    "🦋 Em um restaurante 🦋",
    "⭐ Foto em casa ⭐",
    "💕 Eu, mãe e irmã na sala 💕",
    "🌹 Selfia juntas 🌹",
    "💗 Nos abraçando e sorrindo 💗"
]

const listaImagens = [
    "fotos/foto1.jpg",
    "fotos/foto2.jpg",
    "fotos/foto3.jpg",
    "fotos/foto4.jpg",
    "fotos/foto5.jpg",
    "fotos/foto6.jpg",
    "fotos/foto7.jpg",
    "fotos/foto8.jpg",
    "fotos/foto9.jpg"
]

const frase = document.getElementById('frase')
const imagem = document.getElementById('imagem')
const contador = document.getElementById('contador')
let indiceAtual = 0
let ultimoIndice = listaFrases.length - 1

function atualizarContador() {
    contador.textContent = `📖 Memória ${indiceAtual + 1} de ${listaFrases.length} ✨`
}

frase.textContent = listaFrases[0]
imagem.src = listaImagens[0]
atualizarContador()

function proximaFoto() {
    if (indiceAtual < ultimoIndice) {
        indiceAtual++
    } else if (indiceAtual == ultimoIndice) {
        indiceAtual = 0
    }

    frase.textContent = listaFrases[indiceAtual]
    imagem.src = listaImagens[indiceAtual]
    atualizarContador()
    
    criarEfeitoClick()
}

// Função para criar pontinhos brilhantes
function criarGlitterDot() {
    const dot = document.createElement('div')
    dot.className = 'glitter-dot'
    dot.style.left = Math.random() * 100 + '%'
    dot.style.animationDuration = 2 + Math.random() * 3 + 's'
    dot.style.animationDelay = Math.random() * 2 + 's'
    dot.style.width = (2 + Math.random() * 4) + 'px'
    dot.style.height = (2 + Math.random() * 4) + 'px'
    
    document.body.appendChild(dot)
    
    setTimeout(() => {
        dot.remove()
    }, 5000)
}

// Função para criar flor CSS
function criarFlorCSS() {
    const flor = document.createElement('div')
    flor.className = 'falling-flower'
    
    const flowerDiv = document.createElement('div')
    flowerDiv.className = 'flower-css'
    
    for(let i = 1; i <= 4; i++) {
        const petal = document.createElement('div')
        petal.className = 'petal'
        flowerDiv.appendChild(petal)
    }
    
    const center = document.createElement('div')
    center.className = 'center'
    flowerDiv.appendChild(center)
    
    flor.appendChild(flowerDiv)
    flor.style.left = Math.random() * 100 + '%'
    flor.style.animationDuration = 5 + Math.random() * 6 + 's'
    flor.style.animationDelay = Math.random() * 3 + 's'
    
    document.body.appendChild(flor)
    
    setTimeout(() => {
        flor.remove()
    }, 11000)
}

// Função para criar borboleta CSS
function criarBorboletaCSS() {
    const borboleta = document.createElement('div')
    borboleta.className = 'butterfly'
    
    const wings = document.createElement('div')
    wings.className = 'butterfly-wings'
    
    const body = document.createElement('div')
    body.className = 'butterfly-body'
    
    wings.appendChild(body)
    borboleta.appendChild(wings)
    
    borboleta.style.top = Math.random() * 80 + '%'
    borboleta.style.left = '-100px'
    borboleta.style.animationDuration = 12 + Math.random() * 8 + 's'
    borboleta.style.animationDelay = Math.random() * 5 + 's'
    
    document.body.appendChild(borboleta)
    
    setTimeout(() => {
        borboleta.remove()
    }, 20000)
}

// Função para criar coração CSS
function criarCoracaoCSS() {
    const coracao = document.createElement('div')
    coracao.className = 'heart-css'
    coracao.style.left = Math.random() * 100 + '%'
    coracao.style.animationDuration = 7 + Math.random() * 7 + 's'
    coracao.style.animationDelay = Math.random() * 4 + 's'
    coracao.style.width = (10 + Math.random() * 10) + 'px'
    coracao.style.height = (10 + Math.random() * 10) + 'px'
    
    document.body.appendChild(coracao)
    
    setTimeout(() => {
        coracao.remove()
    }, 14000)
}

// Criar efeito ao clicar na foto
function criarEfeitoClick() {
    for(let i = 0; i < 15; i++) {
        setTimeout(() => {
            criarGlitterDot()
        }, i * 50)
    }
    
    for(let i = 0; i < 5; i++) {
        setTimeout(() => {
            criarFlorCSS()
        }, i * 100)
    }
    
    for(let i = 0; i < 3; i++) {
        setTimeout(() => {
            criarBorboletaCSS()
        }, i * 150)
    }
}

// Função para abrir o presente
function abrirPresente() {
    const modal = document.getElementById('presenteModal')
    const giftBox = document.getElementById('giftBox')
    const letterCard = document.getElementById('letterCard')
    
    modal.style.display = 'flex'
    
    // Pequeno atraso para a animação
    setTimeout(() => {
        giftBox.classList.add('open')
        
        // Criar efeito de glitter
        for(let i = 0; i < 30; i++) {
            setTimeout(() => {
                criarGlitterDot()
            }, i * 40)
        }
        
        // Mostrar a carta após a caixa abrir
        setTimeout(() => {
            letterCard.classList.add('show')
            
            // Criar mais glitter quando a carta aparece
            for(let i = 0; i < 20; i++) {
                setTimeout(() => {
                    criarGlitterDot()
                }, i * 30)
            }
        }, 600)
    }, 100)
}

// Função para fechar o presente
function fecharPresente() {
    const modal = document.getElementById('presenteModal')
    const giftBox = document.getElementById('giftBox')
    const letterCard = document.getElementById('letterCard')
    
    // Esconder a carta primeiro
    letterCard.classList.remove('show')
    
    // Fechar a caixa
    setTimeout(() => {
        giftBox.classList.remove('open')
    }, 200)
    
    // Fechar o modal
    setTimeout(() => {
        modal.style.display = 'none'
    }, 600)
}

// Fechar modal clicando fora
window.onclick = function(event) {
    const modal = document.getElementById('presenteModal')
    if (event.target == modal) {
        fecharPresente()
    }
}

// Iniciar efeitos contínuos
function iniciarEfeitosContinuos() {
    setInterval(() => {
        if(document.visibilityState === 'visible') {
            criarGlitterDot()
        }
    }, 200)
    
    setInterval(() => {
        if(document.visibilityState === 'visible') {
            criarFlorCSS()
        }
    }, 1200)
    
    setInterval(() => {
        if(document.visibilityState === 'visible') {
            criarBorboletaCSS()
        }
    }, 3500)
    
    setInterval(() => {
        if(document.visibilityState === 'visible') {
            criarCoracaoCSS()
        }
    }, 800)
}

// Iniciar quando a página carregar
window.addEventListener('load', () => {
    iniciarEfeitosContinuos()
    
    for(let i = 0; i < 20; i++) {
        setTimeout(() => criarGlitterDot(), i * 80)
        setTimeout(() => criarFlorCSS(), i * 200)
        setTimeout(() => criarBorboletaCSS(), i * 400)
        setTimeout(() => criarCoracaoCSS(), i * 150)
    }
})

// Efeitos ao passar o mouse
if(imagem) {
    imagem.addEventListener('mouseenter', () => {
        for(let i = 0; i < 8; i++) {
            setTimeout(() => criarGlitterDot(), i * 40)
        }
        for(let i = 0; i < 2; i++) {
            setTimeout(() => criarBorboletaCSS(), i * 100)
        }
    })
}

const messageButton = document.querySelector('.message-button')
if(messageButton) {
    messageButton.addEventListener('mouseenter', () => {
        for(let i = 0; i < 10; i++) {
            setTimeout(() => criarGlitterDot(), i * 30)
        }
    })
}

const memoryButton = document.querySelector('.memory-button')
if(memoryButton) {
    memoryButton.addEventListener('mouseenter', () => {
        for(let i = 0; i < 8; i++) {
            setTimeout(() => criarGlitterDot(), i * 40)
        }
        for(let i = 0; i < 2; i++) {
            setTimeout(() => criarFlorCSS(), i * 80)
        }
    })
}