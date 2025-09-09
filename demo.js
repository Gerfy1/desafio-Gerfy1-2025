import { AbrigoAnimais } from "./src/abrigo-animais.js";

// usem node demo.js para testar <3

function exibirResultado(titulo, resultado) {
  console.log(`\n===== ${titulo} =====`);
  if (resultado.erro) {
    console.log(`Erro: ${resultado.erro}`);
  } else {
    console.log("lista de adoçoes:");
    resultado.lista.forEach((item) => console.log(`  ${item}`));
  }
}

console.log("EXEMPLO 1: Caso basico");
const resultado1 = new AbrigoAnimais().encontraPessoas(
  "RATO,BOLA",
  "RATO,NOVELO",
  "Rex,Fofo"
);
exibirResultado("Exemplo 1", resultado1);

console.log("\nEXEMPLO 2: caso com animal invalido");
const resultado2 = new AbrigoAnimais().encontraPessoas(
  "CAIXA,RATO",
  "RATO,BOLA",
  "Lulu"
);
exibirResultado("Exemplo 2", resultado2);

console.log("\nEXEMPLO 3: caso com brinquedo invalido");
const resultado3 = new AbrigoAnimais().encontraPessoas(
  "CAIXA,PATINETE",
  "RATO,BOLA",
  "Rex"
);
exibirResultado("Exemplo 3", resultado3);

console.log("\nEXEMPLO 4: caso com intercalaçao de brinquedos");
const resultado4 = new AbrigoAnimais().encontraPessoas(
  "BOLA,LASER",
  "BOLA,NOVELO,RATO,LASER",
  "Mimi,Fofo,Rex,Bola"
);
exibirResultado("Exemplo 4", resultado4);

console.log("\nEXEMPLO 5: caso especial do Loco");
const resultado5 = new AbrigoAnimais().encontraPessoas(
  "SKATE,RATO",
  "RATO,NOVELO",
  "Loco,Rex"
);
exibirResultado("Exemplo 5", resultado5);

console.log("\nEXEMPLO 6: gatos nao dividem brinquedos");
const resultado6 = new AbrigoAnimais().encontraPessoas(
  "BOLA,LASER",
  "NOVELO,RATO",
  "Mimi,Zero"
);
exibirResultado("Exemplo 6", resultado6);

console.log("\nEXEMPLO 7: limite de 3 animais por pessoa");
const resultado7 = new AbrigoAnimais().encontraPessoas(
  "RATO,BOLA,LASER,CAIXA",
  "NOVELO,CAIXA",
  "Rex,Bebe,Bola,Mimi"
);
exibirResultado("Exemplo 7", resultado7);
