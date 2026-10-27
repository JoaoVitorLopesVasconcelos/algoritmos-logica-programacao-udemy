//Uma função não nominada, atrelada a uma variavel.

let soma = function(numero1, numero2){
    return numero1 + numero2
}


let multiplicar = (function (numero){ //função auto executavel 
    console.log(5 * 2);
    return 5 * 2;
})();