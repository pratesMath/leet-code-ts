There is an integer array nums sorted in ascending order (with distinct values).

Prior to being passed to your function, nums is possibly left rotated at an unknown index k (1 <= k < nums.length) such that the resulting array is [nums[k], nums[k+1], ..., nums[n-1], nums[0], nums[1], ..., nums[k-1]] (0-indexed). For example, [0,1,2,4,5,6,7] might be left rotated by 3 indices and become [4,5,6,7,0,1,2].

Given the array nums after the possible rotation and an integer target, return the index of target if it is in nums, or -1 if it is not in nums.

You must write an algorithm with O(log n) runtime complexity.

Example 1:

```TXT
Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4
```

Example 2:

```TXT
Input: nums = [4,5,6,7,0,1,2], target = 3
Output: -1
```

Example 3:

```TXT
Input: nums = [1], target = 0
Output: -1
```

Constraints:

- `1 <= nums.length <= 5000`;
- `-10**4 <= nums[i] <= 10**4`;
- All values of nums are unique.;
- nums is an ascending array that is possibly rotated.;
- `-10**4 <= target <= 10**4`;

<h2>Minha explicação</h2>

O desafio **33. Search in Rotated Sorted Array** pede para encontrar o índice de um valor alvo (`target`) dentro de um array que originalmente estava ordenado em ordem crescente, mas que foi rotacionado em um ponto de pivô desconhecido. Caso o elemento não exista, o retorno deve ser `-1`.

O requisito principal de desempenho é obter complexidade de tempo de execução $O(\log n)$.

### A Lógica por Trás do Problema

Sem a rotação, aplicaríamos uma Busca Binária convencional $O(\log n)$. A grande sacada para resolver este problema com a rotação mantendo $O(\log n)$ é reconhecer a seguinte propriedade geométrica do array:

> **Em qualquer array ordenado e rotacionado, ao dividi-lo ao meio, pelo menos uma das duas metades (esquerda ou direita) continuará perfeitamente ordenada.**

#### Passo a Passo do Algoritmo

1. Calculamos o índice do meio (`mid`).
2. Se `nums[mid] === target`, encontramos o elemento.
3. Verificamos qual metade está ordenada:

- **Metade Esquerda Ordenada (`nums[left] <= nums[mid]`):**
- Checamos se o `target` está dentro do intervalo da esquerda (`nums[left] <= target < nums[mid]`).
- Se sim, descartamos a direita (`right = mid - 1`).
- Se não, descartamos a esquerda (`left = mid + 1`).

- **Metade Direita Ordenada (`nums[left] > nums[mid]`):**
- Checamos se o `target` está dentro do intervalo da direita (`nums[mid] < target <= nums[right]`).
- Se sim, descartamos a esquerda (`left = mid + 1`).
- Se não, descartamos a direita (`right = mid - 1`).

### Casos de Borda (Edge Cases)

- **Array com 1 Elemento:** `nums = [1], target = 0` $\rightarrow$ O algoritmo deve validar os limites e retornar `-1` sem estourar índice.
- **Sem Rotação:** O array está perfeitamente ordenado (a rotação foi $k = 0$).
- **Alvo Não Existente:** O loop encerra quando `left > right` e retorna `-1`.

### Solução 1: Simples (Linear Search / Brute Force)

Percorre o array elemento por elemento sem explorar a ordenação parcial. Valide a resposta em `./index.ts -> search()`.

#### Big O Notation

- **Time Complexity:** $O(n)$ — no pior caso, inspeciona todos os $n$ elementos do array.
- **Space Complexity:** $O(1)$ — alocação de memória constante.

### Solução 2: Mais Eficiente (Modified Binary Search)

Aplica a busca binária modificada identificando a metade ordenada em cada iteração. Valide a resposta em `./index.ts -> searchV2()`.

#### Big O Notation

- **Time Complexity:** $O(\log n)$ — reduz o espaço de busca pela metade a cada iteração do loop `while`.
- **Space Complexity:** $O(1)$ — utiliza apenas variáveis de ponteiros (`left`, `right`, `mid`), sem uso adicional de heap.

### Observação

A solução $O(\log n)$ demonstra a capacidade de estender algoritmos clássicos para invariantes modificados. Destacar como você usa a condição `nums[left] <= nums[mid]` para isolar o segmento ordenado prova que você não apenas decorou a busca binária, mas entende as propriedades matematicamente garantidas de ordenação relativa.
