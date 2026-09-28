Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

Example 1:

<img src="image.png" width="400">

```TXT
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]
```

Example 2:

```TXT
Input: root = [1]
Output: [[1]]
```

Example 3:

```TXT
Input: root = []
Output: []
```

Constraints:

- The number of nodes in the tree is in the range [0, 2000];
- -1000 <= Node.val <= 1000;

<h2>Minha explicação</h2>
O desafio **102. Binary Tree Level Order Traversal** pede para percorrer uma árvore binária nível por nível (de cima para baixo) e, em cada nível, da esquerda para a direita, retornando uma lista contendo os valores dos nós agrupados por profundidade.

### A Lógica por Trás do Problema

Este problema é o exemplo clássico para aplicar o algoritmo de **Busca em Largura (BFS - Breadth-First Search)** em árvores.

Existem duas abordagens principais para estruturar a solução:

1. **Abordagem Iterativa (BFS com Fila - Queue):**

- Utilizamos uma fila (_Queue_) para armazenar os nós a serem visitados.

- Em cada iteração do loop principal, capturamos o **tamanho atual da fila** (`levelSize`). Esse tamanho representa exatamente a quantidade de nós presentes no nível atual.

- Processamos exatamente `levelSize` elementos da fila, adicionando seus valores ao grupo do nível e enfileirando seus filhos (`left` e `right`) para o próximo nível.

2. **Abordagem Recursiva (DFS com Índice de Profundidade):**

- Utilizamos Busca em Profundidade (DFS) passando a profundidade atual (`level`) como parâmetro.

- Usamos o valor do `level` para acessar a posição correspondente no array bidimensional de resultados. Se o subarray para aquele nível ainda não existir, nós o criamos na hora.

### Casos de Borda (Edge Cases)

- **Árvore Vazia:** `root === null` $\rightarrow$ Retorna `[]` imediatamente.

- **Árvore com 1 Nó:** Retorna `[[val]]`.

- **Árvore Desbalanceada (Inclinada):** Funciona da mesma forma, criando sub-arrays com apenas 1 elemento por nível.

### Estrutura do Nó (TreeNode)

```typescript
class TreeNode {
	val: number;
	left: TreeNode | null;
	right: TreeNode | null;

	constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
		this.val = val === undefined ? 0 : val;
		this.left = left === undefined ? null : left;
		this.right = right === undefined ? null : right;
	}
}
```

### Solução 1: Simples (Recursive DFS with Level Indexing)

Aplica a travessia em profundidade repassando a profundidade do nó atual como argumento da recursão. Valide a resposta em `./index.ts -> levelOrder()`.

#### Big O Notation

- **Time Complexity:** $O(N)$ — visita cada nó da árvore exatamente uma vez.

- **Space Complexity:** $O(H)$ — onde $H$ é a altura da árvore. O espaço auxiliar na pilha de chamadas (_call stack_) varia de $O(\log N)$ para árvores balanceadas até $O(N)$ no pior caso.

### Solução 2: Mais Eficiente (Iterative BFS with Queue Batching)

Mapeia a árvore nível por nível utilizando uma fila (_Queue_) e capturando o tamanho do nível antes do processamento dos nós. Valide a resposta em `./index.ts -> levelOrderV2()`.

#### Big O Notation

- **Time Complexity:** $O(N)$ — cada nó entra e sai da fila exatamente uma vez.

- **Space Complexity:** $O(W)$ — onde $W$ é a largura máxima da árvore (número de nós na camada mais larga). No pior caso de uma árvore binária completa, o último nível armazena $N/2$ nós, resultando em $O(N)$ no Heap.

### Observações

A **Solução 2** (BFS com Fila) é o padrão esperado para problemas de nível ou distância em árvores/grafos. A estratégia de tirar um "snapshot" da fila com `const levelSize = queue.length` é o grande truque de implementação: ela evita a necessidade de utilizar dois arrays/filas separados para distinguir quando um nível termina e o outro começa.
