
// JOIN: O metodo join() junta todos os elementos de uma array em uma string.

const nomes = ["Matheus", "Lucas", "Ana", "Fulano"];
//console.log(nomes);

const listaNomes = nomes.join(" - ");
//console.log(listaNomes);




// indexOf: O metodo pode procurar em elemento dentro de um array e retorna o indice (posição) do elemento.

const posicaoItem = nomes.indexOf("Fulano");
console.log(posicaoItem);

console.log(nomes[posicaoItem]);

