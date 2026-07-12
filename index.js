import entradaDados from "readline-sync";
import listaDeFrutas from "./dados.js";

import {
  calcularTentativasRestantes,
  criarPalavraOculta,
  formatarLetrasTentadas,
  formatarPalavraOculta,
  normalizarTexto,
  obterDesenhoForca,
  obterMensagemFimDeJogo,
  sortearPalavra,
  validarLetraDigitada,
  verificarJogoGanho,
  verificarLetraPresenteNaPalavra,
} from "./funcoes.js";

const LIMITE_DE_ERROS = 6;

const STATUS_JOGO = Object.freeze({
  EM_ANDAMENTO: "em andamento",
  VENCEU: "venceu",
  PERDEU: "perdeu",
});

function jogarForca() {
  const palavraEscolhida = sortearPalavra(listaDeFrutas);
  const letrasTentadas = new Set();
  const letrasCorretas = new Set();

  let erros = 0;
  let statusJogo = STATUS_JOGO.EM_ANDAMENTO;
  let palavraOculta = criarPalavraOculta(palavraEscolhida, letrasCorretas);

  console.log("\n========== JOGO DA FORCA ==========");
  console.log(`A fruta possui ${[...palavraEscolhida].length} letras.\n`);

  while (statusJogo === STATUS_JOGO.EM_ANDAMENTO) {
    const tentativasRestantes = calcularTentativasRestantes(
      erros,
      LIMITE_DE_ERROS,
    );

    console.log(obterDesenhoForca(erros));
    console.log(`\nFruta: ${formatarPalavraOculta(palavraOculta)}`);
    console.log(`Letras tentadas: ${formatarLetrasTentadas(letrasTentadas)}`);
    console.log(`Tentativas restantes: ${tentativasRestantes}`);

    const entrada = entradaDados.question("\nDigite uma letra: ");

    if (!validarLetraDigitada(entrada)) {
      console.log("\nEntrada inválida. Digite somente uma letra.\n");
      continue;
    }

    const letraDigitada = normalizarTexto(entrada);

    if (letrasTentadas.has(letraDigitada)) {
      console.log(`\nVocê já tentou a letra "${letraDigitada}". Tente outra.\n`);
      continue;
    }

    letrasTentadas.add(letraDigitada);

    if (verificarLetraPresenteNaPalavra(palavraEscolhida, letraDigitada)) {
      letrasCorretas.add(letraDigitada);
      palavraOculta = criarPalavraOculta(palavraEscolhida, letrasCorretas);
      console.log("\nLetra correta!\n");
    } else {
      erros += 1;
      console.log("\nA letra não está na palavra.\n");
    }

    if (verificarJogoGanho(palavraOculta)) {
      statusJogo = STATUS_JOGO.VENCEU;
    } else if (erros >= LIMITE_DE_ERROS) {
      statusJogo = STATUS_JOGO.PERDEU;
    }
  }

  console.log(obterDesenhoForca(erros));
  console.log(`\nFruta: ${formatarPalavraOculta(palavraEscolhida)}`);
  console.log(`\n${obterMensagemFimDeJogo(statusJogo, palavraEscolhida)}\n`);
}

function desejaJogarNovamente() {
  const resposta = normalizarTexto(
    entradaDados.question("Deseja jogar novamente? (s/n): "),
  );

  return resposta === "s" || resposta === "sim";
}

do {
  jogarForca();
} while (desejaJogarNovamente());

console.log("\nJogo encerrado. Até a próxima!\n");
