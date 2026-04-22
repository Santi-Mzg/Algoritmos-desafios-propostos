const readline = require("readline");

function fib(n) {
  if (!Number.isInteger(n))
    throw new Error("N deve ser um inteiro");
  if (n < 0)
    throw new Error("N deve ser maior ou igual a 0");

  if (n < 2) 
    return n;

  let fibo = [0, 1];

  for (let i = 2; i <= n; i++) {
    fibo[i] = fibo[i - 1] + fibo[i - 2];
  }

  return fibo[fibo.length - 1];
}



// Console input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite um número: ", (input) => {
  try {
    const n = Number(input);

    const resultado = fib(n);
    console.log(`fib(${n}) = ${resultado}`);

  } catch (erro) {
    console.error("Erro:", erro.message);
  } finally {
    rl.close();
  }
});