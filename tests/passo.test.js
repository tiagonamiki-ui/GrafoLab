import test from "node:test";
import assert from "node:assert/strict";
import { criarPasso } from "../js/algorithms/passo.js";

test("o passo não muda quando o algoritmo altera o estado depois", () => {
  const vertices = { A: "atual" };
  const estrutura = { tipo: "heap", itens: [["D", 9]] };
  const tabela = { dist: { A: 0, D: Infinity }, pred: { D: null } };
  const passo = criarPasso({ descricao: "Início", vertices, estrutura, tabela });

  vertices.A = "visitado";
  estrutura.itens[0][1] = 6;
  estrutura.itens.push(["C", 8]);
  tabela.dist.D = 6;

  assert.deepEqual(passo, {
    descricao: "Início",
    vertices: { A: "atual" },
    arestas: {},
    estrutura: { tipo: "heap", itens: [["D", 9]] },
    tabela: { dist: { A: 0, D: Infinity }, pred: { D: null } },
  });
});

test("campos não informados recebem valores padrão", () => {
  assert.deepEqual(criarPasso({ descricao: "Fim" }), {
    descricao: "Fim",
    vertices: {},
    arestas: {},
    estrutura: null,
    tabela: null,
  });
});

test("passo sem descrição é recusado", () => {
  assert.throws(() => criarPasso({ descricao: "" }), TypeError);
  assert.throws(() => criarPasso({}), TypeError);
});
