const readline = require("readline");

function primos(n, divisor = 2) {
  if (!Number.isInteger(n))
    throw new Error("N deve ser um inteiro");
  if (n < 1)
    throw new Error("N deve ser maior a 1");

  if (divisor * divisor > n) return true;

  if (n % divisor === 0) return false;

  return primos(n, divisor + 1);
}


// Console input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite um número: ", (input) => {
  try {
    const n = Number(input);

    const resultado = primos(n);
    console.log(`primos(${n}) = ${resultado}`);

  } catch (erro) {
    console.error("Erro:", erro.message);
  } finally {
    rl.close();
  }
});