//Aula mais strings
let umaString = 'alguma coisa';

console.log(umaString[9]); //retorna a letra i 
console.log(umaString.charAt(9)); //retorna a letra i 
console.log(umaString.indexOf('i')); //retorna o número 9 que está na posição i
console.log(umaString.search(/i/)); // tb retorna o número 9- índice da primeira ocorrência da letra i. Mas além disso, pode ser usado com expressões regulares
console.log(umaString.lastIndexOf('i')); // vai de trás pra frente e retorna o número 9 que está na última posição i
console.log(umaString.lastIndexOf('a', 3)); //trás o caractere a de trás pra frente, começando na posição 3, ou seja, a letra g
console.log(umaString.match(/[a-z]/g)); //Isso é uma expressão regular-retorna um array com todas as letras minúsculas
console.log(umaString.replace('alguma', 'qualquer')); //substitui a palavra alguma por qualquer. Tb pode ser usado com expressões regulares
console.log(umaString.length); //retorna o número de caracteres da string, incluindo os espaços
console.log(umaString.slice(2, 6)); //é pra pegar tipo uma fatia/parte da string - retorna os caracteres da posição 2 até a posição 6, sem incluir a posição 6
console.log(umaString.slice(-5)); //dá pra usar números negativos, aí a contagem começa de trás pra frente. Nesse caso, retorna os últimos 5 caracteres da string.
console.log(umaString.split(' ')); //quebra a string em um array, usando o espaço como separador. 
console.log(umaString.split('a')); //quebra a string em um array, usando a letra a como separador.
 
