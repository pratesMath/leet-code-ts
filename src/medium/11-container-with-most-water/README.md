You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.

Notice that you may not slant the container.

Example 1:

<img src="./image.png" width="300">

```TXT
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
Explanation: The above vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water (blue section) the container can contain is 49.
```

Example 2:

```TXT
Input: height = [1,1]
Output: 1
```

Constraints:

- `n == height.length`;
- `2 <= n <= 10**5`;
- `0 <= height[i] <= 10**4`;

---

<h2> Minha explicação</h2>

O desafio **11. Container With Most Water** pede para encontrar duas linhas verticais em um array de alturas (`height`) que, junto com o eixo X, formem um recipiente capaz de reter a maior quantidade possível de água.

### A Lógica por Trás do Problema

A quantidade de água armazenada entre duas linhas é a **área de um retângulo**:

$$\text{Área} = \text{Largura} \times \text{Altura}$$

1. **Largura:** É a distância horizontal entre os dois índices ($right - left$).
2. **Altura do Recipiente:** É limitada pela **menor linha** entre as duas escolhidas ($\min(height[left], height[right])$), pois a água transbordaria se usássemos a linha maior.

#### Intuição Geométrica para Otimização (Dois Ponteiros)

- Se começarmos com a maior largura possível (um ponteiro no **início** `left = 0` e outro no **fim** `right = height.length - 1`), qualquer movimento para dentro reduzirá a largura.

- Para compensar a perda de largura e tentar encontrar uma área maior, precisamos encontrar uma **altura maior**.

- Se movermos a linha mais alta, a altura máxima do recipiente continuará limitada pela linha menor (ou por uma ainda menor). Portanto, a área nunca aumentará.
- A única chance matemática de encontrar um recipiente maior é **deslocar o ponteiro da linha menor** na esperança de encontrar uma linha mais alta.

### Casos de Borda (Edge Cases)

- **Tamanho Mínimo ($n = 2$):** O array contém exatamente dois elementos. A área é dada diretamente por $1 \times \min(height[0], height[1])$.

- **Linhas de Mesma Altura:** Exemplo `[1, 1]`. Nesses casos, mover qualquer um dos ponteiros produz o mesmo resultado lógico.

### Solução 1: Simples (Brute Force)

Compara todas as combinações de pares de linhas usando dois loops aninhados.

> **Aviso:** Com a restrição $n \le 10^5$, esta solução causa _Time Limit Exceeded_ (TLE) no LeetCode devido à complexidade quadrática.

#### Análise de Complexidade (Big O Notation)

- **Time Complexity:** $O(n^2)$ — avalia $n(n-1)/2$ combinações de pares.
- **Space Complexity:** $O(1)$ — memória constante.

### Solução 2: Mais Eficiente (Two Pointers)

Utiliza o padrão de dois ponteiros convergindo para o centro em tempo linear.

#### Análise de Complexidade (Big O Notation)

- **Time Complexity:** $O(n)$ — realiza uma única passagem linear, inspecionando cada elemento no máximo uma vez.
- **Space Complexity:** $O(1)$ — utiliza apenas variáveis simples de controle de índice e área sem alocação de memória auxiliar na Heap.

### Observação

A solução $O(n)$ elimina a busca exaustiva usando eliminação gananciosa (_Greedy Elimination_): provamos matematicamente que subproblemas que mantêm a linha menor e reduzem a largura são estritamente piores, permitindo descartá-los sem cálculo. No runtime V8 do Node.js, esta abordagem roda com consumo insignificante de CPU e sem provocar intervenções do Garbage Collector.
