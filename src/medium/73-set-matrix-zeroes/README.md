Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's.

You must do it in place.

Example 1:

<img src="./image.png" width="200">

```TXT
Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
Output: [[1,0,1],[0,0,0],[1,0,1]]
```

Example 2:

<img src="./image-2.png" width="200">

```TXT
Input: matrix = [[0,1,2,0],[3,4,5,2],[1,3,1,5]]
Output: [[0,0,0,0],[0,4,5,0],[0,3,1,0]]
```

Constraints:

- `m == matrix.length`;
- `n == matrix[0].length`;
- `1 <= m, n <= 200`;
- `-2**31 <= matrix[i][j] <= 2**31 - 1`;

Follow up:

- A straightforward solution using `O(mn)` space is probably a bad idea;
- A simple improvement uses `O(m + n)` space, but still not the best solution;
- Could you devise a constant space solution?

<h2>Minha explicação</h2>

O desafio **73. Set Matrix Zeroes** exige alterar uma matriz 2D de números inteiros `matrix` de tamanho $m \times n$: se um elemento for `0`, toda a sua linha e toda a sua coluna devem ser convertidas para `0`.

A alteração deve ser feita **in-place** (modificando a matriz original diretamente sem retornar uma nova matriz).

### A Lógica por Trás do Problema

#### A Armadilha Clássica

O erro mais comum é alterar uma linha e uma coluna para `0` no exato momento em que um elemento `0` é encontrado durante a varredura. Fazer isso transforma células originalmente não nulas em `0`s, gerando um "efeito dominó" que acaba zerando a matriz inteira.

#### Como Resolver sem Efeito Dominó

Para evitar zerar a matriz precocemente, precisamos de **duas fases**:

1. **Fase de Mapeamento:** Identificar e registrar quais linhas e colunas contêm `0`.
2. **Fase de Aplicação:** Atualizar as células da matriz com base nos registros da primeira fase.

#### O Truque para Espaço Auxiliar $O(1)$

Em vez de criar arrays ou conjuntos extras para registrar as linhas e colunas zeradas ($O(m + n)$ de memória), podemos utilizar a **primeira linha** e a **primeira coluna da própria matriz** como marcadores de estado:

- Se `matrix[r][c] === 0`, marcamos `matrix[r][0] = 0` e `matrix[0][c] = 0`.
- Como a célula `matrix[0][0]` pertence simultaneamente à primeira linha e à primeira coluna, usamos duas variáveis booleanas separadas (`firstRowHasZero` e `firstColHasZero`) para rastrear se a primeira linha/coluna contava originalmente com zeros.

### Casos de Borda (Edge Cases)

- **Matriz de Linha Única ou Coluna Única ($1 \times n$ ou $m \times 1$):** Tratar a primeira linha/coluna sem sobrescrever indicadores prematuramente.
- **Nenhum Zero na Matriz:** A matriz permanece inalterada sem reprocessamento de células.
- **Matriz Cheia de Zeros:** Todas as células são zeradas sem loops infinitos.

### Solução 1: Simples (Usando Sets Auxiliares)

Mapeia os índices de linhas e colunas afetados usando conjuntos (`Set`), exigindo memória extra $O(m + n)$. Valide a resposta em `./index.ts -> setZeroes()`.

#### Big O Notation

- **Time Complexity:** $O(m \times n)$ — realiza duas passagens completas pela matriz de dimensões $m \times n$.
- **Space Complexity:** $O(m + n)$ — aloca memória nos `Set`s para até $m$ linhas e $n$ colunas.

### Solução 2: Mais Eficiente / Produção (In-Place State Markers $O(1)$ Space)

Reutiliza a primeira linha e a primeira coluna como registradores de estado, alcançando espaço auxiliar estritamente constante. Valide a resposta em `./index.ts -> setZeroesV2()`.

#### Big O Notation

- **Time Complexity:** $O(m \times n)$ — passa pela matriz um número fixo de vezes sem repetições aninhadas desnecessárias.
- **Space Complexity:** $O(1)$ espaço auxiliar — utiliza apenas duas variáveis booleanas (`firstRowHasZero` e `firstColHasZero`), sem alocação dinâmica no Heap.

### Observações

1. **Reutilização da Memória de Entrada:** A Solução 2 ilustra a técnica de _In-Place State Encoding_, na qual a própria estrutura de dados recebida é usada temporariamente como armazenamento auxiliar de metadados.
2. **Ordem de Execução do Limpeza:** Na Solução 2, zerar o corpo interno da matriz (Passo 4) **antes** de zerar a primeira linha e coluna (Passos 5 e 6) é essencial. Se a primeira linha ou coluna fosse zerada prematuramente, os marcadores de estado guardados nelas seriam destruídos, zerando a matriz por engano.
