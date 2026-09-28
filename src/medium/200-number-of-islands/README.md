Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.

Example 1:

```TXT
Input: grid = [
["1","1","1","1","0"],
["1","1","0","1","0"],
["1","1","0","0","0"],
["0","0","0","0","0"]
]
Output: 1
```

Example 2:

```TXT
Input: grid = [
["1","1","0","0","0"],
["1","1","0","0","0"],
["0","0","1","0","0"],
["0","0","0","1","1"]
]
Output: 3
```

Constraints:

- `m == grid.length`;
- `n == grid[i].length`;
- `1 <= m, n <= 300`;
- `grid[i][j] is '0' or '1'`;

<h2>Minha explicação</h2>

O desafio **200. Number of Islands** consiste em contar o número de "ilhas" em uma matriz 2D de caracteres (`grid`), onde `'1'` representa terra e `'0'` representa água.

Uma ilha é formada por terras adjacentes conectadas horizontalmente ou verticalmente e está completamente cercada por água.

### A Lógica por Trás do Problema

Este problema modela a matriz 2D como um **Grafo Não-Direcionado**, no qual cada célula de terra (`'1'`) é um nó e as células vizinhas nas 4 direções (Cima, Baixo, Esquerda, Direita) são as arestas.

O objetivo real é contar a quantidade de **Componentes Conectados** (_Connected Components_) no grafo:

1. **Varredura da Matriz:** Percorremos o grid célula por célula usando dois loops aninhados (`row` e `col`).
2. **Descoberta de Nova Ilha:** Quando encontramos uma célula com valor `'1'`, incrementamos o contador total de ilhas (`islandCount++`).
3. **Afundamento da Ilha (_Sinking the Island_):** A partir dessa célula recém-encontrada, navegamos por toda a ilha conectada (usando DFS ou BFS) e alteramos o valor de todas as suas células de `'1'` para `'0'` (ou para um estado "visitado"). Isso garante que as células da mesma ilha não sejam contadas novamente como novas ilhas nas iterações seguintes.

### Casos de Borda (Edge Cases)

- **Grid Vazio:** `grid = []` ou `grid = [[]]` $\rightarrow$ Retorna `0`.
- **Grid de Água Total:** `grid` contendo apenas `'0'`s $\rightarrow$ Retorna `0`.
- **Grid de Terra Total:** `grid` contendo apenas `'1'`s $\rightarrow$ Retorna `1` (a ilha inteira se funde em uma só).

### Solução 1: Simples (Recursive DFS with In-Place Mutation)

Aplica Busca em Profundidade (DFS) recursiva para explorar e afundar a ilha até atingir os limites da matriz ou encontrar água.

#### Big O Notation

- **Time Complexity:** $O(M \times N)$ — onde $M$ é o número de linhas e $N$ é o número de colunas. Cada célula é visitada no máximo duas vezes (pelo loop principal e pela busca).
- **Space Complexity:** $O(M \times N)$ — no pior caso (matriz preenchida inteiramente com terra), a profundidade da pilha de execução (_call stack_) pode chegar a $M \times N$.

### Solução 2: Mais Eficiente / Produção (Iterative BFS with Queue)

Substitui a recursão por Busca em Largura (BFS) usando uma fila (`queue`). As células de terra são "afundadas" imediatamente no momento em que entram na fila, prevenindo duplicação de elementos no Heap.

#### Big O Notation

- **Time Complexity:** $O(M \times N)$ — percorre todos os vértices da matriz em tempo linear estrito.
- **Space Complexity:** $O(\min(M, N))$ — no pior caso, o número máximo de células armazenadas na fila simultaneamente não excede a menor dimensão do grid.

### Observações

1. **Vantagem de Memória do BFS:** A **Solução 2** (BFS) consome no máximo $O(\min(M, N))$ de espaço em memória Heap, enquanto o DFS da **Solução 1** pode estourar a pilha de chamadas (_Stack Overflow_) com $O(M \times N)$ em matrizes grandes.
2. **Importância do "Afundamento Precoce" (_Enqueue-time Sinking_):** Na Solução 2, alterar `grid[newRow][newCol] = '0'` **no momento em que a célula entra na fila** (e não quando sai) é crucial. Se deixarmos para alterar o valor na remoção (`queue.shift()`), vizinhos em comum serão enfileirados múltiplas vezes, inflando o consumo de memória exponencialmente.
