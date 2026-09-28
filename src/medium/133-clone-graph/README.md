Given a reference of a node in a connected undirected graph.

Return a deep copy (clone) of the graph.

Each node in the graph contains a value (int) and a list (List[Node]) of its neighbors.

```java
class Node {
	public int val;
	public List<Node> neighbors;
}
```

Test case format:

For simplicity, each node's value is the same as the node's index (1-indexed). For example, the first node with val == 1, the second node with val == 2, and so on. The graph is represented in the test case using an adjacency list.

An adjacency list is a collection of unordered lists used to represent a finite graph. Each list describes the set of neighbors of a node in the graph.

The given node will always be the first node with val = 1. You must return the copy of the given node as a reference to the cloned graph.

Example 1:

<img src="image.png" width="300">

```TXT
Input: adjList = [[2,4],[1,3],[2,4],[1,3]]
Output: [[2,4],[1,3],[2,4],[1,3]]
Explanation: There are 4 nodes in the graph.
1st node (val = 1)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).
2nd node (val = 2)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).
3rd node (val = 3)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).
4th node (val = 4)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).
```

Example 2:

<img src="image-2.png" width="100">

```TXT
Input: adjList = [[]]
Output: [[]]
Explanation: Note that the input contains one empty list. The graph consists of only one node with val = 1 and it does not have any neighbors.
```

Example 3:

```TXT
Input: adjList = []
Output: []
Explanation: This an empty graph, it does not have any nodes.
```

Constraints:

- The number of nodes in the graph is in the range [0, 100];
- `1 <= Node.val <= 100`;
- Node.val is unique for each node;
- There are no repeated edges and no self-loops in the graph;
- The Graph is connected and all nodes can be visited starting from the given node;

<h2>Minha explicação</h2>

O desafio **133. Clone Graph** pede para criar uma cópia profunda (_deep copy_) de um grafo não-direcionado e totalmente conectado. Cada nó contém um valor inteiro (`val`) e uma lista de referências para seus vizinhos (`neighbors`).

Uma cópia profunda exige que nenhum nó ou lista do grafo retornado compartilhe referências de memória com o grafo original.

### A Lógica por Trás do Problema

Diferente de árvores (que são acíclicas e possuem hierarquia pai-filho bem definida), os grafos podem conter **ciclos** e **múltiplos caminhos** apontando para o mesmo nó.

Se tentarmos clonar o grafo ingênuamente via travessia sem controle de estado, cairemos em um **loop infinito** ao seguir um ciclo ou criaremos nós duplicados na memória.

#### O Padrão Fundamental: Hash Map de Referências

A chave para clonar qualquer grafo é manter um **`Map<Node, Node>`** de mapeamento:

- **Chave:** O nó original (`Node`).
- **Valor:** A sua respectiva cópia clonada (`Node`).

Sempre que a travessia alcança um nó:

1. **Se o nó já está no Map:** Ele já foi clonado anteriormente. Retornamos diretamente a referência clonada existente.
2. **Se o nó NÃO está no Map:** Criamos o nó clonado, salvamos a relação `Map.set(original, clone)` e navegamos para clonar e conectar todos os seus vizinhos.

### Casos de Borda (Edge Cases)

- **Grafo Vazio:** `node === null` $\rightarrow$ Retorna `null`.
- **Nó Único sem Vizinhos:** Grafo com apenas 1 nó e `neighbors = []` $\rightarrow$ Retorna o nó clonado com lista de vizinhos vazia.
- **Grafo com Ciclos Diretos:** Dois nós apontando um para o outro ($A \leftrightarrow B$). O `Map` impede chamadas infinitas.

### Definição da Classe do Nó

```typescript
class Node {
	val: number;
	neighbors: Node[];

	constructor(val?: number, neighbors?: Node[]) {
		this.val = val === undefined ? 0 : val;
		this.neighbors = neighbors === undefined ? [] : neighbors;
	}
}
```

### Solução 1: Simples (Recursive DFS with Hash Map)

Utiliza Busca em Profundidade (DFS) com recursão e um mapa de visitados para clonar o grafo. Valide a resposta em `./index.ts -> cloneGraph()`.

#### Big O Notation

- **Time Complexity:** $O(V + E)$ — onde $V$ é o número de vértices (nós) e $E$ é o número de arestas (conexões). Cada nó e cada conexão são visitados uma única vez.
- **Space Complexity:** $O(V)$ — aloca até $V$ entradas no `visitedMap` e consome até $O(V)$ na pilha de execução (_call stack_) no pior caso de um grafo linear.

### Solução 2: Mais Eficiente / Produção (Iterative BFS with Queue)

Substitui a recursão por uma Busca em Largura (BFS) usando uma fila (`queue`) explícita e processamento iterativo no Heap. Valide a resposta em `./index.ts -> cloneGraphV2()`.

#### Big O Notation

- **Time Complexity:** $O(V + E)$ — processa todos os vértices e arestas exatamente uma vez.
- **Space Complexity:** $O(V)$ — utiliza memória na Heap do JavaScript para o `visitedMap` e a `queue`, sem risco de estouro de pilha de chamada (_stack overflow_).

### Observações

1. **Uso Nativo de Referências de Objeto no JavaScript/TypeScript:** No V8, a chave do `Map` em `Map<Node, Node>` armazena a referência de memória exata do objeto (`SameValueZero`). Isso permite buscas em $O(1)$ por identidade de objeto sem precisar serializar IDs ou criar propriedades artificiais no nó original.
2. **DFS vs. BFS em Grafos Densos:** A **Solução 2** (BFS) é a escolha mais segura para sistemas reais em Node.js. Grafos profundos podem facilmente exceder o limite de pilha de recursão de funções (_Maximum Call Stack Size_), enquanto o BFS gerencia o estado na memória Heap através da fila.
