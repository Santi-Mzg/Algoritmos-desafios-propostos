const readline = require("readline");

function fib(n, memo = {}) {
  if (!Number.isInteger(n))
    throw new Error("N deve ser um inteiro");
  if (n < 0)
    throw new Error("N deve ser maior ou igual a 0");

  if (n in memo) 
    return memo[n];

  if (n < 2) 
    return n;

  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  
  return memo[n];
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