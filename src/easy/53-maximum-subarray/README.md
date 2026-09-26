Given an integer array nums, find the sub-array with the largest sum, and return its sum.

Example 1:

```TXT
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: The sub-array [4,-1,2,1] has the largest sum 6.
```

Example 2:

```TXT
Input: nums = [1]
Output: 1
Explanation: The sub-array [1] has the largest sum 1.
```

Example 3:

```TXT
Input: nums = [5,4,-1,7,8]
Output: 23
Explanation: The sub-array [5,4,-1,7,8] has the largest sum 23.
```

Constraints:

- `1 <= nums.length <= 10**5`;
- `-10**4 <= nums[i] <= 10**4`;

Follow up: If you have figured out the O(n) solution, try coding another solution using the divide and conquer approach, which is more subtle.

---

<h2>Minha explicação</h2>

O desafio **53. Maximum Sub-array** pede para encontrar a soma do **sub-array contínuo** que possui a maior soma de elementos dentro de um array de números inteiros (`nums`).

### A Lógica por Trás do Problema

Um sub-array deve obrigatoriamente manter elementos **consecutivos**. A dificuldade surge com os números negativos: eles diminuem o valor da soma acumulada.

A chave do problema está em responder à seguinte pergunta a cada elemento percorrido:

> _"É melhor juntar o número atual ao sub-array que venho construindo até agora, ou descartar o passado e começar um novo sub-array a partir do número atual?"_

- Se a soma acumulada até o momento for **negativa**, ela só vai prejudicar os números seguintes. Portanto, o melhor caminho é descartá-la e reiniciar a contagem a partir do número atual.
- Se a soma acumulada for **positiva**, vale a pena mantê-la e adicionar o número atual a ela.

Essa abordagem é conhecida como **Algoritmo de Kadane**, uma aplicação clássica e eficiente de **Programação Dinâmica**.

### Casos de Borda (Edge Cases)

- **Array com 1 Elemento:** Retorna o próprio elemento (ex: `[1]` $\rightarrow$ `1`).

- **Array Inteiramente de Números Negativos:** Exemplo `[-3, -1, -2]`. O algoritmo deve retornar o maior número isoladamente (`-1`), em vez de somá-los ou retornar `0`.

### Solução 1: Simples (Força Bruta)

Calcula a soma de todas as combinações possíveis de sub-arrays com dois loops aninhados. Valide a resposta em `./index.ts -> maxSub-Array()`.

> **Aviso de Entrevista:** Com $N\le 10^5$, esta solução atinge $O(n^2)$ de tempo e gera estouro de tempo (_Time Limit Exceeded_) no LeetCode. Serve para demonstrar a evolução de raciocínio.

- **Complexidade de Tempo:** $O(n^2)$ — avalia $n(n+1)/2$ sub-arrays.
- **Complexidade de Espaço:** $O(1)$ — alocação constante.

### Solução 2: Otimizada (Algoritmo de Kadane - $O(n)$)

Itera pelo array em uma única passagem mantendo o estado local da maior soma possível que termina na posição atual e atualiza a maior soma global vista até o momento. Valide a resposta em `./index.ts -> maxSub-ArrayV2()`.

- **Complexidade de Tempo:** $O(n)$ — passa por cada elemento do array exatamente uma vez.
- **Complexidade de Espaço:** $O(1)$ — utiliza apenas duas variáveis numéricas simples (`currentSum` e `maxSum`) sem alocar novos arrays ou mapas.

### Visão de Engenheiro

1. **Trade-offs de Algoritmos:** A solução de Kadane atinge $O(n)$ reduzindo o escopo de subproblemas locais sem necessitar da alocação de uma tabela DP de tamanho $O(n)$, economizando uso da memória Heap do Node.js.
2. **Abordagem de Divisão e Conquista (Follow-up):** O LeetCode sugere no final uma abordagem por _Divisão e Conquista_. Essa alternativa divide o array ao meio e atinge $O(n \log n)$, sendo útil para cenários em que os dados estão distribuídos ou processados em paralelo.
