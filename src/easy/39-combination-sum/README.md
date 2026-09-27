Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order.

The same number may be chosen from candidates an unlimited number of times. Two combinations are unique if the frequency of at least one of the chosen numbers is different.

The test cases are generated such that the number of unique combinations that sum up to target is less than 150 combinations for the given input.

Example 1:

```TXT
Input: candidates = [2,3,6,7], target = 7
Output: [[2,2,3],[7]]
Explanation:
2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times.
7 is a candidate, and 7 = 7.
These are the only two combinations.
```

Example 2:

```TXT
Input: candidates = [2,3,5], target = 8
Output: [[2,2,2,2],[2,3,3],[3,5]]
```

Example 3:

```TXT
Input: candidates = [2], target = 1
Output: []
```

Constraints:

- `1 <= candidates.length <= 30`;
- `2 <= candidates[i] <= 40`;
- All elements of candidates are distinct;
- `1 <= target <= 40`;

<h2>Minha explicação</h2>

O desafio **39. Combination Sum** consiste em encontrar todas as combinações únicas de números dentro do array de inteiros `candidates` cujos elementos somados resultem exatamente no valor `target`.

As duas regras fundamentais do problema são:

1. **Reutilização Ilimitada:** O mesmo número de `candidates` pode ser escolhido um número ilimitado de vezes na mesma combinação.
2. **Unicidade de Combinações:** Duas combinações são iguais se possuem as mesmas frequências dos mesmos elementos, independente da ordem (ex: `[2, 2, 3]` e `[3, 2, 2]` são a mesma combinação).

### A Lógica por Trás do Problema

Este é o problema arquetípico para o padrão de **Backtracking** (Busca em Profundidade / DFS em Árvore de Decisão).

A cada passo da exploração, construímos um caminho incremental mantendo o registro dos elementos escolhidos até o momento:

1. **Árvore de Decisão:** Para qualquer candidato no índice `i`, temos duas escolhas:

- **Incluir `candidates[i]`:** Adicionamos o elemento à combinação e chamamos a função recursiva no **mesmo índice `i**` (pois o número pode ser reutilizado).
- **Excluir `candidates[i]`:** Avançamos para o próximo índice (`i + 1`) sem incluir o elemento atual.

2. **Casos Base de Parada:**

- **Sucesso:** A soma atual atinge exatamente o `target`. Copiamos a combinação atual para o resultado.
- **Falha (Poda):** A soma atual ultrapassa o `target` ou o índice excede o tamanho do array. Interrompemos o caminho e voltamos atrás (_backtrack_).

### Casos de Borda (Edge Cases)

- **Nenhuma combinação válida:** O candidato menor é maior do que o `target` $\rightarrow$ Retorna `[]`.
- **Target composto por um único número:** Exemplo `candidates = [2], target = 4` $\rightarrow$ Retorna `[[2, 2]]`.

### Solução 1: Simples (Classic Binary Decision Backtracking)

Utiliza uma estrutura de decisão binária explícita (incluir elemento atual mantendo o índice vs. avançar para o próximo índice). Valide a resposta em `./index.ts -> combinationSum()`.

#### Big O Notation

- **Time Complexity:** $O(2^{T/M})$, onde $T$ é o `target` e $M$ é o menor valor em `candidates`. A profundidade da árvore de decisão é de no máximo $T/M$.
- **Space Complexity:** $O(T/M)$ para a pilha de chamadas recursivas (_call stack_) e o array temporário de combinação.

### Solução 2: Mais Eficiente (Sorting + Loop Backtracking with Early Pruning)

Ordena o array de candidatos previamente em ordem crescente. Essa ordenação permite realizar **Poda Antecipada** (_Early Pruning_): no momento em que um candidato é maior do que o saldo restante do `target`, interrompemos o loop imediatamente (`break`), descartando todas as ramificações subsequentes. Valide a resposta em `./index.ts -> combinationSumV2()`.

#### Big O Notation

- **Time Complexity:** $O(N^{T/M + 1})$, onde $N$ é o número de candidatos, $T$ é o `target` e $M$ é o menor elemento. Na prática, a poda antecipada reduz drasticamente o número de nós visitados em comparação com a Solução 1.
- **Space Complexity:** $O(T/M)$ — consumo de memória proporcional à profundidade máxima da pilha de recursão.

### Observação

1. **Mutação de Array vs. Imutabilidade:** Note o uso de `currentCombination.push()` seguido de `currentCombination.pop()` em vez de passar `[...currentCombination, candidate]` a cada chamada recursiva. Isso evita alocar novos arrays no Heap a cada nível da árvore, reduzindo drasticamente o trabalho do Garbage Collector no V8.
2. **Poda de Árvore (_Branch Pruning_):** Ordenar a entrada para aplicar o `break` precoce na Solução 2 mostra maturidade algorítmica ao evitar o processamento de ramos computacionais sabidamente inválidos.
