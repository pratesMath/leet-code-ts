Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

Example 1:

```TXT
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
```

Example 2:

```TXT
Input: intervals = [[1,4],[4,5]]
Output: [[1,5]]
Explanation: Intervals [1,4] and [4,5] are considered overlapping.
```

Example 3:

```TXT
Input: intervals = [[4,7],[1,4]]
Output: [[1,7]]
Explanation: Intervals [1,4] and [4,7] are considered overlapping.
```

Constraints:

- `1 <= intervals.length <= 10**4`;
- `intervals[i].length == 2`;
- `0 <= starti <= endi <= 10**4`;

<h2>Minha explicação</h2>

O desafio **56. Merge Intervals** consiste em receber uma lista de intervalos bidimensionais `intervals`, onde cada elemento `intervals[i] = [inicio, fim]`, e fundir todos os intervalos que se sobrepõem. O resultado final deve ser um array contendo apenas intervalos disjuntos (que não se sobrepõem).

### A Lógica por Trás do Problema

A grande dificuldade em comparar intervalos em um array desordenado é que um intervalo no final da lista pode se fundir com um intervalo no início.

#### A Chave da Solução: Ordenação Inicial

Quando ordenamos os intervalos pelo seu tempo de **início** (`start`), transformamos uma busca multidirecional complexa em uma varredura linear simples da esquerda para a direita:

1. **Ordenação:** Ordenamos os intervalos por `start` crescente ($A_{inicio} \le B_{inicio}$).
2. **Condição de Sobreposição:** Como garantia da ordenação, para qualquer intervalo atual e o último intervalo inserido no resultado (`ultimoInserido`), sabemos que `atual[0] >= ultimoInserido[0]`. Portanto, existe sobreposição **se e somente se**:

$$\text{atual}[0] \le \text{ultimoInserido}[1]$$

3. **Fusão de Intervalos:**

- **Se houver sobreposição:** Atualizamos o tempo de término do último intervalo inserido para $\max(\text{ultimoInserido}[1], \text{atual}[1])$.
- **Se não houver sobreposição:** O intervalo atual é independente e pode ser adicionado como um novo item na lista final.

### Casos de Borda (Edge Cases)

- **Array com 1 Intervalo:** Retorna o array imediatamente sem processamento (`[[1, 4]]`).
- **Intervalos Contidos Inteiramente:** Exemplo `[[1, 10], [2, 3]]` $\rightarrow$ O intervalo maior engloba completamente o menor, mantendo `[1, 10]`.
- **Intervalos que se Tocam nas Limites:** Exemplo `[[1, 4], [4, 5]]` $\rightarrow$ Devem ser fundidos em `[1, 5]`.

### Solução 1: Simples (Brute Force / Pairwise Comparison sem Ordenação)

Compara repetidamente todos os pares de intervalos até que nenhuma fusão adicional seja possível. Demonstrado aqui para ilustrar a razão pela qual a ordenação é a otimização fundamental. Valide a resposta em `./index.ts -> merge()`.

#### Big O Notation

- **Time Complexity:** $O(n^2)$ a $O(n^3)$ — No pior caso, realiza múltiplas passagens quadráticas comparando todos os pares possíveis até que não haja mais fusões pendentes.
- **Space Complexity:** $O(n)$ — Aloca novos arrays intermediários a cada iteração do loop `while`.

### Solução 2: Mais Eficiente (Sorting + Greedy Single Pass)

Ordena os intervalos em ordem crescente pelo tempo inicial e realiza a fusão em uma única varredura linear. Valide a resposta em `./index.ts -> mergeV2()`.

#### Big O Notation

- **Time Complexity:** $O(n \log n)$ — A etapa de ordenação leva $O(n \log n)$. A varredura linear subsequente roda em $O(n)$, totalizando $O(n \log n)$.
- **Space Complexity:** $O(n)$ ou $O(1)$ auxiliar — Requer $O(n)$ de memória para retornar a nova lista de intervalos. A ordenação interna `Array.prototype.sort()` da V8 engine utiliza Timsort ($O(n)$ de espaço auxiliar).

### Observações

1. **Garantia de Não-Mutação:** Em sistemas distribuídos e APIs Node.js, mutar os parâmetros de entrada pode gerar efeitos colaterais indesejados (_side effects_). A Solução 2 constrói um novo array de resultados enquanto faz mutações locais apenas nos sub-arrays internos recém-alocados.
2. **Padrão de Intervalos:** Aprender a ordenar por `start` nesta questão prepara você diretamente para outros desafios clássicos do LeetCode, como _Non-overlapping Intervals (435)_, _Insert Interval (57)_ e _Meeting Rooms II (253)_.
