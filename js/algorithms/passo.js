/**
 * Contrato de um passo, usado por todos os algoritmos e pela interface.
 *
 * Cada algoritmo exporta executar(grafo, origem) → { passos, resultado },
 * e cada item de `passos` é criado por criarPasso:
 *
 * {
 *   descricao: "Relaxando B→D: dist(D) 9 → 6",
 *   vertices:  { A: "visitado", B: "atual", D: "fronteira" },
 *   arestas:   { "B-D": "examinada", "A-B": "escolhida" },
 *   estrutura: { tipo: "heap", itens: [["D", 6], ["C", 8]] },
 *   tabela:    { dist: {...}, pred: {...} }   // ou matriz, no Floyd
 * }
 *
 * `estrutura` e `tabela` são null quando o algoritmo não as usa.
 *
 * O estado é copiado: o algoritmo pode continuar alterando seus objetos sem
 * mudar os passos já criados. É isso que permite voltar na execução.
 */
export function criarPasso({
  descricao,
  vertices = {},
  arestas = {},
  estrutura = null,
  tabela = null,
}) {
  if (typeof descricao !== "string" || descricao === "") {
    throw new TypeError("Todo passo precisa de uma descrição.");
  }
  return structuredClone({ descricao, vertices, arestas, estrutura, tabela });
}
