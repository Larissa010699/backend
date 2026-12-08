import PromptSync from "prompt-sync"

const prompt = PromptSync()

let num = Number(prompt('Digite um número para a tabuada: '))
let op = prompt('Digite a operação: + Soma, - Subtração, * Multiplicação, / Divisão: ')


//while
let i = 1
do{
    switch(op){
        case '+':
            console.log(num, op, i, '=', num + i)
            break
            case '-':
            console.log(num, op, i, '=', num - i)
            break
            case '*':
            console.log(num, op, i, '=', num * i)
            break
            case '/':
            console.log(num, op, i, '=', num / i)
            break
            default:
                console.log('Operador Inválido!')
    }
    i++
}while(i<=10)

// while(true){
//  switch(op){
//         case '+':
//             console.log(num, op, i, '=', num + i)
//             break
//             case '-':
//             console.log(num, op, i, '=', num - i)
//             break
//             case '*':
//             console.log(num, op, i, '=', num * i)
//             break
//             case '/':
//             console.log(num, op, i, '=', num / i)
//             break
//             default:
//                 console.log('Operador Inválido!')
//     }
//     if(i === 10){
//         break
//     }
//     i++ // i = i+1
// }


// while(i<=10){
//  switch(op){
//         case '+':
//             console.log(num, op, i, '=', num + i)
//             break
//             case '-':
//             console.log(num, op, i, '=', num - i)
//             break
//             case '*':
//             console.log(num, op, i, '=', num * i)
//             break
//             case '/':
//             console.log(num, op, i, '=', num / i)
//             break
//             default:
//                 console.log('Operador Inválido!')
//     }
//     i++ // i = i+1
// }


//for
// for(let i = 1; i<=10; i++ ){
//     switch(op){
//         case '+':
//             console.log(num, op, i, '=', num + i)
//             break
//             case '-':
//             console.log(num, op, i, '=', num - i)
//             break
//             case '*':
//             console.log(num, op, i, '=', num * i)
//             break
//             case '/':
//             console.log(num, op, i, '=', num / i)
//             break
//             default:
//                 console.log('Operador Inválido!')
//     }
    
// }