Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

Example 1:

```TXT
Input: nums = [1,2,3,1]
Output: true
Explanation: The element 1 occurs at the indices 0 and 3.
```

Example 2:

```TXT
Input: nums = [1,2,3,4]
Output: false
Explanation: All elements are distinct.
```

Example 3:

```TXT
Input: nums = [1,1,1,3,3,4,3,2,4,2]
Output: true
```

Constraints:

- `1 <= nums.length <= 10**5`;
- `-10**9 <= nums[i] <= 10**9`;

---

<h2>Minha explicação</h2>

O desafio **217. Contains Duplicate** solicita verificar se existe qualquer valor que apareça **pelo menos duas vezes** dentro de um array de inteiros (`nums`). A função deve retornar `true` se houver duplicatas e `false` caso todos os elementos sejam distintos.

### A Lógica por Trás do Problema

Este é o problema fundamental para avaliar trade-offs entre **Complexidade de Tempo** e **Complexidade de Espaço** usando estruturas de busca rápida.

Existem três formas clássicas de pensar a solução:

1. **Força Bruta ($O(n^2)$):** Comparar cada elemento com todos os outros através de dois loops aninhados. Inviável para a restrição de tamanho de $10^5$ elementos.

2. **Ordenação ($O(n \log n)$):** Ao ordenar o array, quaisquer elementos duplicados ficarão vizinhos (lado a lado). Basta percorrer o array uma vez checando se `nums[i] === nums[i + 1]`.
3. **Tabela Hash / Set ($O(n)$):** Utilizar um `Set` (estrutura baseada em Hash Table) que permite buscar (`has`) e inserir (`add`) elementos em tempo constante $O(1)$. Enquanto percorremos o array, checamos se o número atual já existe no `Set`.

### Casos de Borda (Edge Cases)

- **Array com 1 Elemento:** Como a restrição permite $N \ge 1$, um array de tamanho 1 não pode ter duplicatas (retorna `false` imediatamente).

- **Duplicata no Início:** Arrays como `[1, 1, 2, 3, 4]` devem se beneficiar do **retorno antecipado** (_early exit_), finalizando em $O(1)$ sem processar o restante da estrutura.

### Solução 1: Simples (Ordenação / Pouca Memória Extra)

Esta abordagem foca em simplicidade conceitual e não exige a criação de mapas de frequência explicitamente. Valide a resposta em `./index.ts -> containsDuplicate()`.

- **Complexidade de Tempo:** $O(n \log n)$ — dominado pelo custo de ordenação do `Array.prototype.sort()`.
- **Complexidade de Espaço:** $O(1)$ a $O(n)$ — depende da implementação interna do algoritmo de ordenação (Timsort na V8 engine aloca memória auxiliar $O(n)$).

### Solução 2: Mais Eficiente (Hash Set com Retorno Antecipado)

Utiliza a estrutura `Set` para buscas em $O(1)$ e encerra a execução no exato instante em que encontra a primeira duplicata. Valide a resposta em `./index.ts -> containsDuplicateV2()`.

- **Complexidade de Tempo:** $O(n)$ — realiza no máximo uma passagem pelo array. No melhor caso (duplicata nas primeiras posições), roda em tempo constante $O(1)$.
- **Complexidade de Espaço:** $O(n)$ — no pior caso (todos os elementos distintos), o `Set` armazenará $n$ elementos na memória Heap.

**Visão de Engenheiro:** Embora concisa e elegante, essa solução obriga o runtime do Node.js a instanciar um `Set` com **todos** os elementos de `nums` antes de comparar o tamanho. A **Solução 2** (com loop explícito e `has()`) é superior em produção porque interrompe a alocação de memória no exato instante em que descobre o primeiro elemento duplicado.
