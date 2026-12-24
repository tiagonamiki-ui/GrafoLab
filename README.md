# GrafoLab

Visualizador e simulador de algoritmos em grafos, com execução passo a passo.
Trabalho semestral de Estruturas de Dados II.

**Dupla:** Tiago Mitiaki Namiki e Ulisses Rodrigues Barreto

**Situação:** em construção. Por enquanto existem a página inicial e o contrato do passo.

## Algoritmos previstos

- BFS e DFS
- Dijkstra, Bellman-Ford e Floyd-Warshall
- Prim e Kruskal (com Union-Find)

## Como rodar

O projeto usa JavaScript puro com módulos ES, sem dependências para instalar.
Abrir o `index.html` direto do disco não funciona, porque o navegador bloqueia
os módulos; sirva a pasta:

```
python -m http.server
```

Depois acesse <http://localhost:8000>. A extensão Live Server do VS Code também serve.

## Testes

Com o Node.js 20 ou mais recente:

```
npm test
```

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `js/model/` | grafo, representações e validação das entradas |
| `js/structures/` | fila, pilha, heap e Union-Find |
| `js/algorithms/` | os algoritmos e o contrato do passo (`passo.js`) |
| `js/ui/` | editor, desenho, player e painel |
| `js/io/` | salvar e abrir grafos em JSON |
| `exemplos/` | grafos de exemplo |
| `tests/` | testes |

A interface depende dos algoritmos, que dependem das estruturas e do modelo.
Modelo, estruturas e algoritmos não acessam a página, então podem ser testados
sem navegador.
