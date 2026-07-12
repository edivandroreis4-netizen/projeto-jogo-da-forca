import assert from "node:assert/strict";
import test from "node:test";

import {
  calcularTentativasRestantes,
  criarPalavraOculta,
  normalizarTexto,
  validarLetraDigitada,
  verificarJogoGanho,
  verificarLetraPresenteNaPalavra,
} from "../funcoes.js";

test("normaliza maiúsculas, espaços e acentos", () => {
  assert.equal(normalizarTexto("  PÊRA  "), "pera");
});

test("aceita somente uma letra", () => {
  assert.equal(validarLetraDigitada("a"), true);
  assert.equal(validarLetraDigitada("Á"), true);
  assert.equal(validarLetraDigitada("ab"), false);
  assert.equal(validarLetraDigitada("7"), false);
});

test("verifica uma letra sem diferenciar acentos ou caixa", () => {
  assert.equal(verificarLetraPresenteNaPalavra("Pêssego", "e"), true);
  assert.equal(verificarLetraPresenteNaPalavra("Banana", "B"), true);
  assert.equal(verificarLetraPresenteNaPalavra("Uva", "x"), false);
});

test("monta a palavra oculta usando as letras acertadas", () => {
  assert.equal(criarPalavraOculta("Banana", new Set(["a"])), "_a_a_a");
  assert.equal(criarPalavraOculta("Pêssego", new Set(["e"])), "_ê__e__");
});

test("identifica vitória quando não existem caracteres ocultos", () => {
  assert.equal(verificarJogoGanho("Banana"), true);
  assert.equal(verificarJogoGanho("B_nana"), false);
});

test("calcula tentativas restantes sem retornar valor negativo", () => {
  assert.equal(calcularTentativasRestantes(2, 6), 4);
  assert.equal(calcularTentativasRestantes(8, 6), 0);
});
