Given a binary search tree (BST), find the lowest common ancestor (LCA) node of two given nodes in the BST.

According to the definition of LCA on Wikipedia: “The lowest common ancestor is defined between two nodes p and q as the lowest node in T that has both p and q as descendants (where we allow a node to be a descendant of itself).”

Example 1:

<img src="./image.png" width="200" >

```TXT
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
Output: 6
Explanation: The LCA of nodes 2 and 8 is 6.
```

Example 2:

<img src="./image-2.png" width="200" >

```TXT
Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
Output: 2
Explanation: The LCA of nodes 2 and 4 is 2, since a node can be a descendant of itself according to the LCA definition.
```

Example 3:

```TXT
Input: root = [2,1], p = 2, q = 1
Output: 2
```

Constraints:

- The number of nodes in the tree is in the range `[2, 10**5]`.
- `-10**9 <= Node.val <= 10**9`;
- All Node.val are unique.
- p != q
- p and q will exist in the BST.

---

<h2>Minha explicação</h2>

O desafio 235. Lowest Common Ancestor of a Binary Search Tree exige encontrar o Menor Ancestral Comum (LCA) entre dois nós distintos (p e q) dentro de uma Árvore Binária de Busca (BST).

O Menor Ancestral Comum entre p e q é definido como o nó mais profundo na árvore que possui ambos p e q como descendentes (sendo que um nó pode ser descendente de si mesmo).

**A Lógica por Trás do Problema**
A chave deste desafio é aproveitar a propriedade fundamental de uma Árvore Binária de Busca (BST):

- Todos os nós na sub-árvore esquerda têm valores menores que o nó atual.
- Todos os nós na sub-árvore direita têm valores maiores que o nó atual.

Ao navegar a partir da raiz, você só precisa avaliar 3 cenários simples:

- Ambos os nós estão à direita: Se os valores de p.val e q.val forem maiores que raiz.val, o ancestral comum só pode estar na sub-árvore direita.
- Ambos os nós estão à esquerda: Se os valores de p.val e q.val forem menores que raiz.val, o ancestral comum só pode estar na sub-árvore esquerda.
- Ponto de Divisão (Bifurcação): Se um valor for menor e o outro for maior que raiz.val (ou se o nó atual for exatamente igual a p ou q), você encontrou o ponto de divisão. A raiz atual é o Menor Ancestral Comum.

**Casos de Borda (Edge Cases)**

- Um nó é ancestral direto do outro: Exemplo 2 ($p = 2, q = 4$). Ao chegar no nó 2, q.val (4) é maior que 2, mas como o próprio nó atual é p (2), a bifurcação ocorre no próprio nó 2.
- Nós em lados opostos: Exemplo 1 ($p = 2, q = 8$). A raiz é 6; como $2 < 6$ e $8 > 6$, a resposta imediata é 6.

**Solução 1: Recursiva (Simples e Declarativa)**
Utiliza a pilha de chamadas da função para descer na árvore de acordo com as propriedades da BST. Valide a resposta em `./index.ts -> lowestCommonAncestor()`.

- Complexidade de Tempo: $O(h)$ — onde $h$ é a altura da árvore. Para árvores balanceadas é $O(\log n)$, e no pior caso (árvore inclinada) é $O(n)$.
- Complexidade de Espaço: $O(h)$ — consome memória proporcional à altura da árvore na pilha de execução (call stack).

**Solução 2: Iterativa (Mais Eficiente)**
Em vez de usar recursão, um simples loop while altera a referência do ponteiro atual até encontrar o ponto de divisão, reduzindo a complexidade de espaço para $O(1)$. Valide a resposta em `./index.ts -> lowestCommonAncestorV2()`.

- Complexidade de Tempo: $O(h)$ — navega apenas por um único caminho da raiz até o ancestral comum.
- Complexidade de Espaço: $O(1)$ — memória estritamente constante, sem alocação de objetos ou chamadas recursivas.
