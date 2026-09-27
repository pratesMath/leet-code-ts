Given head, the head of a linked list, determine if the linked list has a cycle in it.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

Return true if there is a cycle in the linked list. Otherwise, return false.

Example 1:

<img src="./image.png" width="300" >

```TXT
Input: head = [3,2,0,-4], pos = 1
Output: true
Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).
```

Example 2:

<img src="./image-2.png" width="100" >

```TXT
Input: head = [1,2], pos = 0
Output: true
Explanation: There is a cycle in the linked list, where the tail connects to the 0th node.
```

Example 3:

<img src="./image-3.png" width="75" >

```TXT
Input: head = [1], pos = -1
Output: false
Explanation: There is no cycle in the linked list.
```

Constraints:

- The number of the nodes in the list is in the range `[0, 10**4]`;
- `-10**5 <= Node.val <= 10**5`;
- pos is -1 or a valid index in the linked-list;

Follow up: Can you solve it using O(1) (i.e. constant) memory?

---

<h2>Minha explicação</h2>

O desafio **141. Linked List Cycle** pede para identificar se uma lista encadeada possui um **ciclo**. Existe um ciclo quando algum nó da lista pode ser alcançado novamente seguindo continuamente os ponteiros `next`.

### A Lógica por Trás do Problema

Este desafio é a introdução perfeita ao padrão de **Ponteiros Lento e Rápido** (_Fast & Slow Pointers_ ou _Algoritmo de Detecção de Ciclos de Floyd_).

Existem duas abordagens principais para solucioná-lo:

1. **Rastreamento com Set ($O(n)$ Espaço):**
   Percorremos a lista gravando as referências de memória de cada nó visitado em um `Set`. Se ao navegar para o próximo nó encontrarmos uma referência que já existe no `Set`, confirmamos que há um ciclo. Se o ponteiro atingir `null`, a lista é finita.
2. **Tartaruga e Lebre - Algoritmo de Floyd ($O(1)$ Espaço):**
   Imagine dois corredores em uma pista de corrida:

- Um **ponteiro lento** (tartaruga) que anda **1 passo** por vez.
- Um **ponteiro rápido** (lebre) que anda **2 passos** por vez.

Se a pista for em linha reta (sem ciclo), a lebre chegará ao fim (`null`) rapidamente. Se a pista for circular (com ciclo), a lebre entrará no circuito primeiro, e como ela é mais rápida, ela inevitavelmente "dará uma volta" e colidirá exatamente no mesmo nó onde a tartaruga está.

### Casos de Borda (Edge Cases)

- **Lista Vazia:** `head === null` $\rightarrow$ Retorna `false`.

- **Lista com 1 Único Nó sem Ciclo:** `head.next === null` $\rightarrow$ Retorna `false`.

- **Lista com 1 Único Nó com Auto-Ciclo:** `head.next === head` $\rightarrow$ Retorna `true`.

### Solução 1: Simples (Rastreamento por Set)

Armazena as referências de memória dos nós já visitados. Valide a resposta em `index.ts -> hasCycle()`.

- **Complexidade de Tempo:** $O(n)$ — visita cada nó no máximo uma vez.
- **Complexidade de Espaço:** $O(n)$ — armazena até $n$ referências de nós na memória Heap.

### Solução 2: Mais Eficiente (Algoritmo de Floyd / Ponteiros Lento e Rápido)

Atende diretamente à provocação de _Follow-up_ do LeetCode ao resolver o problema usando **memória constante $O(1)$**. Valide a resposta em `index.ts -> hasCycleV2()`.

- **Complexidade de Tempo:** $O(n)$ — se houver um ciclo, o ponteiro rápido alcançará o lento em no máximo $K$ iterações, onde $K$ é o tamanho do ciclo.
- **Complexidade de Espaço:** $O(1)$ — utiliza apenas duas variáveis de ponteiro locais na pilha de execução (_stack_), sem alocar objetos adicionais na Heap do V8.

### Por que a Solução 2 é a Escolha do Engenheiro Sênior?

1. **Eficiência de Memória:** A **Solução 1** pode estourar o limite de memória para listas gigantes (ex: $10^6$ nós) devido ao crescimento proporcional do `Set`. A **Solução 2** utiliza estritamente 2 ponteiros, independente da quantidade de nós.
2. **Pressão no Garbage Collector:** No ecossistema Node.js, não criar estruturas adicionais dentro do loop significa evitar alocação de objetos descartáveis na Heap, reduzindo as interrupções por coleta de lixo (_GC pauses_).
