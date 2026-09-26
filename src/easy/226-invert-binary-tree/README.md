Given the root of a binary tree, invert the tree, and return its root.

Example 1:

<img src="./image.png" width=700 />

```TXT
Input: root = [4,2,7,1,3,6,9]
Output: [4,7,2,9,6,3,1]
```

Example 2:

<img src="./image-2.png" width=700 />

```TXT
Input: root = [2,1,3]
Output: [2,3,1]
```

Example 3:

```TXT
Input: root = []
Output: []
```

Constraints:

- The number of nodes in the tree is in the range `[0, 100]`;
- `-100 <= Node.val <= 100`;

---

<h2>Minha explicação</h2>

O desafio "226. Invert Binary Tree" consiste em espelhar uma árvore binária: para cada nó da árvore, seu filho da esquerda deve virar o filho da direita, e vice-versa.

**A Lógica por Trás do Problema**
A inversão de uma árvore binária é uma operação recursiva/de travessia por natureza.

1. Troca Local: Para qualquer nó individual em que você esteja, a operação é simples: inverter a referência do ponteiro left com o ponteiro right.
2. Propagação para Sub-árvores: Após inverter os filhos diretos do nó atual, essa mesma operação de inversão precisa ser aplicada a todos os descendentes (sub-árvore esquerda e sub-árvore direita).
3. Casos Base: A travessia para quando encontramos um nó nulo (null), momento em que não há mais filhos para inverter.

**Casos de Borda (Edge Cases)**

- Árvore Vazia: A raiz recebida é null. Retorna null imediatamente.
- Nó Folha: Um nó sem filhos (left === null e right === null). Os ponteiros são trocados sem erros e o nó é retornado normalmente.
- Árvore Desbalanceada / Desproporcional: A inversão deve funcionar independente de a árvore estar inclinada para apenas um dos lados.

**Solução 1: Recursiva / DFS (Simples e Elegante)**
Esta abordagem utiliza Busca em Profundidade (DFS). É a forma mais direta de resolver o problema em poucas linhas.

- Complexidade de Tempo: $O(n)$ — visita cada nó da árvore exatamente uma vez.
- Complexidade de Espaço: $O(h)$ — onde $h$ é a altura da árvore. No pior caso (árvore totalmente desbalanceada), consome $O(n)$ na pilha de chamadas (call stack).

**Solução 2: Iterativa / BFS com Fila (Mais Eficiente e Segura)**
A abordagem iterativa utiliza Busca em Largura (BFS) com uma fila (Queue). Ela processa a árvore nível por nível e elimina o risco de estouro de pilha (Stack Overflow).

- Complexidade de Tempo: $O(n)$ — visita cada nó exatamente uma vez.
- Complexidade de Espaço: $O(w)$ — onde $w$ é a largura máxima da árvore (número de nós no último nível), armazenados na memória heap via array/fila, em vez da pilha de execução da V8.

**Comparativo**

1. Recursão vs. Iteração: A solução recursiva é idônea para a limitação deste problema no LeetCode ($N \le 100$). Em sistemas reais com árvores extremamente profundas, a solução iterativa (BFS ou DFS com pilha explícita) evita o erro de Maximum Call Stack Size Exceeded na V8.
2. Uso de Memória Heap: Na Solução 2, o uso de shift() em arrays do JavaScript tem custo $O(k)$ para re-indexação. Em cenários de produção de altíssima escala, substituir o array por uma estrutura de Fila Verdadeira (com ponteiros head e tail) reduz esse overhead para $O(1)$ por operação.
