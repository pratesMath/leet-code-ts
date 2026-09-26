You are given an image represented by an m x n grid of integers image, where image[i][j] represents the pixel value of the image. You are also given three integers sr, sc, and color. Your task is to perform a flood fill on the image starting from the pixel image[sr][sc].

To perform a flood fill:

1. Begin with the starting pixel and change its color to color.
2. Perform the same process for each pixel that is directly adjacent (pixels that share a side with the original pixel, either horizontally or vertically) and shares the same color as the starting pixel.
3. Keep repeating this process by checking neighboring pixels of the updated pixels and modifying their color if it matches the original color of the starting pixel.
4. The process stops when there are no more adjacent pixels of the original color to update.

Return the modified image after performing the flood fill.

Example 1:

```
Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2

Output: [[2,2,2],[2,2,0],[2,0,1]]
```

Explanation:

<img src="./image.png" width=700 >

From the center of the image with position (sr, sc) = (1, 1) (i.e., the red pixel), all pixels connected by a path of the same color as the starting pixel (i.e., the blue pixels) are colored with the new color.

Note the bottom corner is not colored 2, because it is not horizontally or vertically connected to the starting pixel.

Example 2:

```TXT
Input: image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0

Output: [[0,0,0],[0,0,0]]
```

Explanation:

The starting pixel is already colored with 0, which is the same as the target color. Therefore, no changes are made to the image.

Constraints:

- `m == image.length`;
- `n == image[i].length`;
- `1 <= m, n <= 50`;
- `0 <= image[i][j], color < 2**16`;
- `0 <= sr < m`;
- `0 <= sc < n`;

---

<h2>Minha explicação</h2>

O desafio ""733. Flood Fill"" simula a ferramenta "Balde de Tinta" (Paint Bucket) de softwares de edição gráfica. Dado um pixel inicial em uma matriz 2D (image[sr][sc]), você deve alterar a cor dele e de todos os pixels adjacentes conectados (horizontalmente ou verticalmente) que compartilhem da mesma cor original.

**A Lógica por Trás do Problema**
Este problema trata a matriz 2D como um Grafo Não-Direcionado, onde cada pixel é um vértice e as conexões entre vizinhos (cima, baixo, esquerda, direita) são as arestas.

1. Captura da Cor Origem: Armazena-se a cor presente em image[sr][sc] antes de qualquer alteração.
2. Exploração de Vizinhos: A partir do pixel inicial, inspeciona-se os 4 vizinhos adjacentes (Cima, Baixo, Esquerda, Direita).
3. Condição de Alteração: Um vizinho só é pintado e explorado se:
   3.1.Estiver dentro das fronteiras da matriz (índices válidos).
   3.2.Possuir exatamente a cor original capturada no início.
4. Propagação: Repete-se o processo para os vizinhos válidos até que não restem pixels conectados com a cor original.

**Caso de Borda Crítico (Edge Case)**

- Nova Cor Igual à Cor Original: Se image[sr][sc] === color, alterar a cor não mudaria a matriz, e tentar buscar vizinhos com a cor antiga causaria um loop infinito / estouro de memória. Deve-se retornar a matriz original imediatamente.

**Solução 1: Recursiva / DFS (Simples e Declarativa)**
A Busca em Profundidade (DFS) percorre cada caminho o mais fundo possível usando a pilha de chamadas (call stack) do sistema. Valide a resposta em `./index.ts -> floodFill()`.

- Complexidade de Tempo: $O(m \times n)$ — visita no máximo cada pixel da matriz uma única vez.
- Complexidade de Espaço: $O(m \times n)$ — no pior caso (matriz inteira com a mesma cor), a pilha de execução armazenará todas as chamadas recursivas.

**Solução 2: Iterativa / BFS com Fila (Mais Eficiente para Produção)**
A Busca em Largura (BFS) processa a expansão da cor em "camadas concentricas" usando uma fila explicita (Queue), eliminando riscos de estouro de pilha na V8 engine. Valide a resposta em `./index.ts -> floodFillV2()`.

- Complexidade de Tempo: $O(m \times n)$ — cada pixel válido entra e sai da fila exatamente uma vez.
- Complexidade de Espaço: $O(m \times n)$ — memória alocada dinamicamente na heap para a fila em vez da call stack do runtime Node.js.

**Dica**
A Solução 2 realiza a alteração da cor no momento em que o pixel é inserido na fila (imagem[novaLinha][novaColuna] = novaCor), e não quando ele é removido. Isso garante que nenhum vizinho seja inserido duas vezes na fila durante a execução, mantendo o consumo de memória sob controle.
