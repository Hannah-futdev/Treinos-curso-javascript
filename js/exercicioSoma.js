/*pedir pro usuário inserir dois valores e realizar a soma*/
/*Readline foi usado porque é um módulo assíncrono que cria interface de linha de comandos interativas (CLIs)*/
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout,
});

readline.question('Insira um número: ', número => {
  console.log(`Você inseriu o número: ${número}`);
readline.question('Insira outro número: ', número2 => {
    console.log(`Você inseriu o número: ${número2}`);
    console.log(`A soma dos números é: ${parseInt(número) + parseInt(número2)}`);
  readline.close();
});
});


