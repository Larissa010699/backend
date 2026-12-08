import PromptSync from "prompt-sync"

const prompt = PromptSync()

let inicio = Number(prompt('Digite um valor inicial: '))
let final = Number(prompt('Digite um valor final: '))
let sorteio = prompt('Quer sortear agora S ou N? ').toUpperCase()
let numero

while(sorteio === 'S'){
    numero = Math.floor(Math.random() * final - inicio) + inicio
    console.log(numero)
    sorteio = prompt('Quer sortear novamente S ou N? ').toUpperCase()
}