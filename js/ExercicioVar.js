/*exercício variáveis*/

/*O objetivo é trocar os valores da variável entre si, sem criar novas variáveis.*/
let varA = 'a'; //b
let varB = 'b'; //c
let varC = 'c'; //a

/*Os colchetes nesse caso definem um array (lista ordenada de valores) que está sendo usado para desestruturação de variáveis. 
ocorre uma atribuição simultânea, onde os valores das variáveis varA, varB e varC são reatribuídos de acordo com a ordem definida no array.*/

/*O lado direito cria uma array com os valores já definidos e o lado esquerdo recebe esses valores já desestruturados. Isso evita a necessidade de criar variáveis temporárias*/
[varA, varB, varC] = [varB, varC, varA];

/*Retorna os valores trocados*/
console.log(varA, varB, varC);
