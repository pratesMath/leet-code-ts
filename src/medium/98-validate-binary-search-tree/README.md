Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A valid BST is defined as follows:

The left subtree of a node contains only nodes with keys strictly less than the node's key.
The right subtree of a node contains only nodes with keys strictly greater than the node's key.
Both the left and right subtrees must also be binary search trees.

Example 1:

<img src="image.png" width="200">

```TXT
Input: root = [2,1,3]
Output: true
```

<img src="image-2.png" width="200">

Example 2:

```TXT
Input: root = [5,1,4,null,null,3,6]
Output: false
Explanation: The root node's value is 5 but its right child's value is 4.
```

Constraints:

- The number of nodes in the tree is in the range `[1, 10**4]`.
- `-2**31 <= Node.val <= 2**31 - 1`;

<h2>Minha explicação</h2>

O desafio **98. Validate Binary Search Tree** pede para verificar se uma árvore binária fornecida é uma **Árvore Binária de Busca (BST)** válida.

As regras para uma BST ser válida são:

1. A subárvore esquerda de um nó contém **apenas** nós com valores **estritamente menores** que o valor do nó pai.

2. A subárvore direita de um nó contém **apenas** nós com valores **estritamente maiores** que o valor do nó pai.

3. Todas as subárvores esquerdas e direitas também devem ser BSTs válidas.

### A Lógica por Trás do Problema

#### A Pegadinha Clássica

A armadilha mais comum é verificar apenas a relação local de parentesco, isto é, checar se `node.left.val < node.val` e `node.left.val > node.val`.

Veja o **Exemplo 2**:

```text
      5
     / \
    1   4
       / \
      3   6

```

Localmente, o nó `4` tem filho esquerdo `3` ($3 < 4$) e filho direito `6` ($6 > 4$). Porém, o nó `3` está na subárvore **direita** da raiz `5`. Como $3 < 5$, a regra global de BST foi violada.

#### Como Resolver Corretamente

1. **Abordagem por Intervalos / Limites (`min` e `max`):**
   Conforme descemos na árvore, propagamos um intervalo válido `(min, max)` para cada nó:

- Ao ir para a **esquerda**, o limite superior (`max`) passa a ser o valor do nó atual.
- Ao ir para a **direita**, o limite inferior (`min`) passa a ser o valor do nó atual.
- Se em algum momento `node.val <= min` ou `node.val >= max`, a árvore é **inválida**.

2. **Abordagem por Travessia Em-Ordem (_In-Order Traversal_):**
   Uma propriedade fundamental de qualquer BST válida é que a sua travessia em-ordem (Esquerda $\rightarrow$ Nó $\rightarrow$ Direita) gera uma sequência de valores **estritamente crescente**.

### Casos de Borda (Edge Cases)

- **Nó Único:** Uma árvore com apenas um nó é sempre válida.

- **Valores Duplicados:** Se dois nós tiverem valores iguais, a árvore é inválida (a regra exige ser estritamente menor/maior).

- **Valores Extremos de Inteiros:** Os valores dos nós podem ser o mínimo/máximo de inteiros de 32 bits ($-2^{31}$ a $2^{31}-1$). O uso de `null` ou `Infinity` previne falhas nesses limites.

### Solução 1: Simples (In-Order Traversal to Array)

Executa uma travessia em-ordem completa, coleta todos os valores em um array e valida se a lista resultante é estritamente crescente.

#### Big O Notation

- **Time Complexity:** $O(N)$ — realiza a travessia de todos os $N$ nós da árvore e depois percorre o array de $N$ elementos.
- **Space Complexity:** $O(N)$ — armazena $N$ elementos no array de valores auxiliares, além de $O(H)$ na pilha de chamadas.

### Solução 2: Mais Eficiente (Recursive Range Validation DFS)

Valida cada nó contra limites dinâmicos `[min, max]` em tempo real com retorno antecipado (_early return_).

#### Big O Notation

- **Time Complexity:** $O(N)$ — no pior caso visita cada nó uma única vez. Se encontrar um nó inválido no início da árvore, interrompe a execução imediatamente em $O(1)$.
- **Space Complexity:** $O(H)$ — onde $H$ é a altura da árvore. Para árvores balanceadas o consumo na pilha de execução é $O(\log N)$, e no pior caso (árvore totalmente inclinada) é $O(N)$. Não aloca memória para arrays no Heap.

### Visão de Engenheiro Sênior

A **Solução 2** é a escolha ideal. Ela elimina a necessidade de armazenar o histórico de nós em um array intermediário, reduzindo o consumo de memória no Heap do Node.js de $O(N)$ para $O(H)$ e permitindo a interrupção precoce da travessia assim que o primeiro nó inválido é detectado.
