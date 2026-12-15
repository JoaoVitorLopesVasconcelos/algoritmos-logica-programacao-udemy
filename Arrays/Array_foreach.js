// Includes - Verifica se um determinado elemento existe em um array e devolve verdadeiro ou falso.

const nomes = ["Matheus", "Lucas", "Ana", "Fulano"];

const verificaNome = nomes.includes("Matheus");

// foreach - Loop que executa uma função para cada elemento do array.

const alunos = ["Matheus", "Lucas", "Ana"];

alunos.forEach((nome) => {
    console.log(`Bem vindo(a), ${nome}!`);
})

const valores = [10, 500, 300];

valores.forEach((valor) => {
    const conta = valor + 150;
    console.log("valor ajustado: " + conta);
})