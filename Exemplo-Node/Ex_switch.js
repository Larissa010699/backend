import PromptSync from "prompt-sync"

const prompt = PromptSync()

let opcao = Number(prompt('Atendimento ao cliente:\nDigite uma opção: \n1-Consulta \n2-Exame \n3-Agendamento \n4-Atendente'))
// Estrutura Escolha
switch (opcao) {
    case 1:
        console.log('Faça a marcação da sua cunsulta!')
        break
    case 2:
        console.log('Marque seu exame!')
        break
    case 3:
        console.log('Visualize seus agendamentos!')
        break
    case 4:
        console.log('Fale com um atendente!')
        break
        default:
            console.log('Número Inválido!')
}