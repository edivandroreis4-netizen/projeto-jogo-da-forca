const DESENHOS_FORCA = Object.freeze([
  `
   +---+
   |   |
       |
       |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
       |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
   |   |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|   |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|\\  |
       |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|\\  |
  /    |
       |
  =========`,
  `
   +---+
   |   |
   O   |
  /|\\  |
  / \\  |
       |
  =========`,
]);

function normalizarTexto(texto) {
  return String(texto)
    .trim()
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function sortearPalavra(listaDePalavras) {
  if (!Array.isArray(listaDePalavras) || listaDePalavras.length === 0) {
    throw new TypeError("A lista de palavras deve ser um array não vazio.");
  }

  const indiceAleatorio = Math.floor(Math.random() * listaDePalavras.length);
  return listaDePalavras[indiceAleatorio];
}

function validarLetraDigitada(entrada) {
  const letraNormalizada = normalizarTexto(entrada);
  return /^[a-z]$/.test(letraNormalizada);
}

function verificarLetraPresenteNaPalavra(palavra, letra) {
  return normalizarTexto(palavra).includes(normalizarTexto(letra));
}

function criarPalavraOculta(palavra, letrasCorretas = new Set()) {
  return [...palavra]
    .map((caractere) => {
      const caractereNormalizado = normalizarTexto(caractere);
      const ehLetra = /^[a-z]$/.test(caractereNormalizado);

      if (!ehLetra) {
        return caractere;
      }

      return letrasCorretas.has(caractereNormalizado) ? caractere : "_";
    })
    .join("");
}

function verificarJogoGanho(palavraOculta) {
  return !palavraOculta.includes("_");
}

function calcularTentativasRestantes(erros, limiteDeErros) {
  if (!Number.isInteger(erros) || !Number.isInteger(limiteDeErros)) {
    throw new TypeError("Erros e limite de erros devem ser números inteiros.");
  }

  return Math.max(limiteDeErros - erros, 0);
}

function formatarPalavraOculta(palavraOculta) {
  return [...palavraOculta].join(" ");
}

function formatarLetrasTentadas(letrasTentadas) {
  if (!(letrasTentadas instanceof Set) || letrasTentadas.size === 0) {
    return "nenhuma";
  }

  return [...letrasTentadas].sort().join(", ");
}

function obterDesenhoForca(erros) {
  const indiceSeguro = Math.min(Math.max(erros, 0), DESENHOS_FORCA.length - 1);
  return DESENHOS_FORCA[indiceSeguro];
}

function obterMensagemFimDeJogo(statusJogo, palavraEscolhida) {
  if (statusJogo === "venceu") {
    return `VOCÊ VENCEU! A fruta era "${palavraEscolhida}".`;
  }

  if (statusJogo === "perdeu") {
    return `VOCÊ PERDEU! A fruta era "${palavraEscolhida}".`;
  }

  throw new Error(`Status de jogo inválido: ${statusJogo}`);
}

export {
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
};
