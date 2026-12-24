import { criarPasso } from "./algorithms/passo.js";

// Provisório: mostra um passo de exemplo até o editor e o player existirem.
const passo = criarPasso({
  descricao: "Relaxando B→D: dist(D) 9 → 6",
  vertices: { A: "visitado", B: "atual", D: "fronteira" },
  arestas: { "A-B": "escolhida", "B-D": "examinada" },
});

document.querySelector("#passo").textContent = passo.descricao;
