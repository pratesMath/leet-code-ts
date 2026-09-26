Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums. If target exists, then return its index. Otherwise, return -1.

You must write an algorithm with O(log n) runtime complexity.

Example 1:

```TXT
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
Explanation: 9 exists in nums and its index is 4
```

Example 2:

```TXT
Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
Explanation: 2 does not exist in nums so return -1
```

Constraints:

- `1 <= nums.length <= 10**4`;
- `-104 < nums[i], target < 10**4`;
- All the integers in nums are unique;
- nums is sorted in ascending order;

---

<h2>Minha explicação</h2>

O desafio "704. Binary Search" exige encontrar a posição (índice) de um número alvo (target) dentro de um array de números inteiros (nums) que já está ordenado em ordem crescente. Caso o elemento não exista no array, o retorno deve ser -1.

O requisito principal de desempenho é implementar uma solução com complexidade de tempo de execução $O(\log n)$.

**A Lógica por Trás do Problema**
Buscar um item em um array desordenado exige varrer item por item (Busca Linear, $O(n)$). Porém, como a entrada já está ordenada, podemos aplicar o princípio de Divisão e Conquista:

1. Definição de Fronteiras: Definimos dois ponteiros, um no início (inicio = 0) e outro no fim do array (fim = nums.length 1. 1).
2. Ponto Médio: Calculamos o índice do meio da janela de busca atual.
3. Comparação Direta:
   3.1. Se o valor do meio for exatamente o target, a busca terminou (retornamos o índice).
   3.2. Se o valor do meio for menor que o target, significa que todos os elementos à esquerda do meio também são menores. Descartamos a metade esquerda ajustando inicio = meio + 1.
   3.3. Se o valor do meio for maior que o target, descartamos a metade direita ajustando fim = meio - 1.
4. Encerramento: Repetimos o processo enquanto inicio <= fim. Se os ponteiros se cruzarem, o elemento não está presente no array.

Ao cortar o espaço de busca pela metade a cada passo, reduzimos drasticamente o número de comparações de $n$ para $\log_2(n)$.

**Casos de Borda (Edge Cases)**

- Array com apenas 1 elemento: O loop executa exatamente uma vez (inicio === fim).
- Alvo Menor ou Maior que todos os elementos: O algoritmo encerra rapidamente deslocando os ponteiros para fora dos limites válidos.
- Elemento nas extremidades: O alvo está exatamente no índice 0 ou no índice nums.length - 1.

**Solução 1: Recursiva (Simples e Declarativa)**
Esta solução demonstra a divisão e conquista através da pilha de execução de funções.

- Complexidade de Tempo: $O(\log n)$ — a cada chamada, reduz a janela pela metade.
- Complexidade de Espaço: $O(\log n)$ — consome memória na pilha de chamadas (call stack) proporcional à profundidade da recursão.

**Solução 2: Iterativa Otimizada (Mais Eficiente)**
Esta abordagem é a ideal para ambientes de produção. Ela roda em um loop while com memória constante $O(1)$ e utiliza bitwise shift para divisão inteira ultra-rápida no ecossistema da V8 engine.

- Complexidade de Tempo: $O(\log n)$ — garante performance mesmo para arrays extensos ($10^4$ elementos requer no máximo ~14 iterações).
- Complexidade de Espaço: $O(1)$ — roda com consumo de memória fixo, reutilizando apenas duas variáveis de ponteiro.

**Ponto de Atenção**
Em linguagens como C++ ou Java, fazer `(inicio + fim) / 2` pode causar estouro de inteiro (Integer Overflow) se inicio + fim superar $2^{31} - 1$. Nesses cenários, a fórmula preventiva usada é `inicio + Math.floor((fim - inicio) / 2)`.

No JavaScript / TypeScript, os números usam o formato `IEEE 754` de precisão dupla (suportando inteiros seguros até $2^{53} - 1$), o que invalida essa preocupação para o limite de dados do Leet Code.
