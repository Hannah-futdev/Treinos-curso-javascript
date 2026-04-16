/*Obj do exercício:pedir pro usuário inserir dois valores e realizar a soma. O resultado aparecerá no navegador.*/

/*prompt() é uma função que exibe uma caixa de diálogo que solicita ao usuário que insira um valor. O valor inserido pelo usuário é retornado como uma string.*/
let num1 = prompt ('insira um número: ');
let num2 = prompt('insira outro número: ');

/*parseInt() é uma função que converte uma string em um número inteiro.*/
num1 = parseInt(num1);
num2 = parseInt(num2);

let resultado = num1+num2;
alert(`O resultado da soma dos valores é: ${resultado}`);


