You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.

Example 1:

<img src="./image.png" alt="Example 1" width="700">

```TXT
  Input: list1 = [1,2,4], list2 = [1,3,4]
  Output: [1,1,2,3,4,4]
```

Example 2:

```TXT
  Input: list1 = [], list2 = []
  Output: []
```

Example 3:

```TXT
  Input: list1 = [], list2 = [0]
  Output: [0]
```

Constraints:

- The number of nodes in both lists is in the range [0, 50];
- `-100 <= Node.val <= 100`;
- Both list1 and list2 are sorted in non-decreasing order;

---

<h2>Minha explicação</h2>

O problema "21. Merge Two Sorted Lists" pede para combinar duas listas encadeadas (Linked Lists) que já estão ordenadas em ordem não decrescente em uma única lista ordenada. O resultado deve reaproveitar os próprios nós existentes apenas alterando seus ponteiros de conexão (next).

**A Lógica por Trás do Problema**

Diferente de arrays contíguos na memória, listas encadeadas funcionam via ponteiros. Para mesclá-las sem alocar novos nós ou criar um novo array:

1. Comparação de Ponteiros: Mantemos um ponteiro de leitura na primeira lista (lista1) e outro na segunda (lista2).
2. Seleção do Menor Valor: Comparamos o valor do nó atual de lista1 com o de lista2.
   2.1. O menor valor é conectado na nossa nova lista.
3. Avanço: Avançamos apenas o ponteiro da lista que forneceu o menor nó e o ponteiro da lista resultante.
4. Finalização Rápida: Quando uma das listas esgotar (null), não é preciso continuar comparando. Basta conectar diretamente o restante da lista que sobrou no final da nova lista, pois ela já está ordenada.

**Casos de Borda (Edge Cases)**

- Uma das listas vazia: Se lista1 for null, o resultado é diretamente lista2 (e vice-versa).
- Ambas as listas vazias: Retorna null.
- Listas com tamanhos diferentes: A iteração para assim que a menor lista acaba, e o restante da maior é anexado de uma só vez.

**Definição da Estrutura de Nó**
No LeetCode, o nó de uma lista encadeada é representado pela seguinte classe:

```TS
class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }
}
```

**Solução 1: Recursiva (Simples e Elegante)**
Esta abordagem resolve o problema de forma declarativa, onde a menor cabeça de lista aponta para o resultado do subproblema de mesclar o restante. Validar resposta em _`./index.ts -> mergeTwoLists()`_.

- Complexidade de Tempo: `O(n + m)` — passa por cada nó das duas listas uma única vez.
- Complexidade de Espaço: `O(n + m)` — consome espaço na pilha de chamadas (call stack) proporcional ao número total de nós.

**Solução 2: Iterativa com Nó Fictício (Mais Eficiente)**
Usamos um Nó Fictício (Dummy Node) para servir de âncora inicial, evitando condicionais adicionais para definir a "cabeça" (head) da lista final. Validar resposta em _`./index.ts -> mergeTwoListsV2()`_.

- Complexidade de Tempo: `O(n + m)` — varredura linear simples pelas duas listas.
- Complexidade de Espaço: `O(1)` — memória constante, não utiliza pilha de chamadas e rearranja apenas as referências em memória existentes.

**Por que a Solução 2 é Superior?**
Em ambientes de produção Node.js / V8, a solução iterativa previne o risco de estouro de pilha (Stack Overflow) caso as listas sejam muito extensas. Além disso, ter complexidade de espaço `O(1)` garante nenhuma pressão adicional sobre o Garbage Collector (GC), pois zero objetos novos de dados são criados além da âncora inicial.
