import PromptSync from "prompt-sync"
const prompt = PromptSync()

// 1. Inicialize a lista com 5 animais
let animais = ["Leão", "Elefante", "Girafa", "Macaco", "Tigre"];

// 2. Mostre o Array inicial
console.log("Lista inicial de animais:");
console.log(animais);

// 3. Solicite quantos animais deseja inserir
let quantidade = Number(prompt("Quantos animais deseja cadastrar?"));

// 4. Solicite os nomes dos animais
if (Number.isInteger(quantidade) && quantidade > 0) {
    for (let i = 0; i < quantidade; i++) {
        let nome = prompt("Digite o nome do animal:");
        animais.push(nome);
    }
} else {
    alert("Quantidade inválida!");
}

// 5. Mostre o Array atualizado
console.log("Lista atualizada:");
console.log(animais);

// 6. Mostre o tamanho total do Array
console.log("Total de animais: " + animais.length);

// 7. Escolha como deseja remover um animal
let opcao = prompt(
    "Escolha uma opção:\n" +
    "1 - Remover o primeiro animal\n" +
    "2 - Remover o último animal"
);

// 8. Faça a remoção
if (opcao == "1") {
    let removido = animais.shift();
    alert("Animal removido: " + removido);

} else if (opcao == "2") {
    let removido = animais.pop();
    alert("Animal removido: " + removido);

} else {
    alert("Opção inválida!");
}

// 9. Mostre o Array após a remoção
console.log("Lista após a remoção:");
console.log(animais);

// 10. Mostre novamente o tamanho do Array
console.log("Total de animais após remoção: " + animais.length);

// 11. Busque um animal no Array
let busca = prompt("Digite o nome do animal que deseja buscar:");

// 12. Verifique se o animal está cadastrado
let encontrado = animais.some(
    animal => animal.toLowerCase() === busca.toLowerCase()
);

if (encontrado) {
    alert("O animal " + busca + " está cadastrado no zoológico!");
} else {
    alert("O animal " + busca + " não está cadastrado!");
}