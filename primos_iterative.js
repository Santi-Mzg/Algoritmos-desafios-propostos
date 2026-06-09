const readline = require("readline");

function primos(n) {
  if (!Number.isInteger(n))
    throw new Error("N deve ser um inteiro");
  if (n < 1)
    throw new Error("N deve ser maior a 1");

  for(let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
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