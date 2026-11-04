
//Splice:
/* 
    Index(indice): A posição no array onde a operação começará.
    Quantidade: O numero de elementos a serem removidos a partir daquela posição.
    Elementos: Os elementos a serem adiconados no index (opcional).
*/

const numeros = [1, 5, 20, 10];

numeros.splice(1, 2, 30);

//console.log(numeros);

const nomes = ["Joao", "Maria", "Matheus", "Ana"]

nomes.splice(3, 0, "Lucas");

console.log(nomes);