Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

Notice that the solution set must not contain duplicate triplets.

Example 1:

```TXT
Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
Explanation:
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
The distinct triplets are [-1,0,1] and [-1,-1,2].
Notice that the order of the output and the order of the triplets does not matter.
```

Example 2:

```TXT
Input: nums = [0,1,1]
Output: []
Explanation: The only possible triplet does not sum up to 0.
```

Example 3:

```TXT
Input: nums = [0,0,0]
Output: [[0,0,0]]
Explanation: The only possible triplet sums up to 0.
```

Constraints:

- `3 <= nums.length <= 3000`;
- `-10**5 <= nums[i] <= 10**5`;

---

<h2>Minha explicação</h2>

O desafio **15. 3Sum** pede para encontrar todas as combinações únicas de três elementos (`[nums[i], nums[j], nums[k]]`) em um array de inteiros que somados resultem em exatamente zero ($nums[i] + nums[j] + nums[k] = 0$).

O principal obstáculo deste problema é garantir que a lista de triplas retornada **não contenha elementos duplicados**, mantendo uma complexidade de tempo aceitável.

### A Lógica por Trás do Problema

O problema reduz a equação $a + b + c = 0$ para $b + c = -a$. Isso significa que podemos fixar o primeiro número ($a$) e transformar a busca dos outros dois números em uma variação do problema **Two Sum** em um array ordenado.

1. **Ordenação:** Ordenamos o array em ordem crescente. A ordenação permite usar a técnica de dois ponteiros e facilita a identificação/eliminação de números duplicados adjacentes.
2. **Fixando o Primeiro Elemento ($a$):** Iteramos pelo array com um índice `i`. Se `nums[i] > 0`, podemos interromper o loop, pois com o array ordenado é impossível três números positivos somarem zero.
3. **Ponteiros Duplos ($b$ e $c$):** Definimos `left = i + 1` e `right = nums.length - 1`.

- Se a soma $nums[i] + nums[left] + nums[right] == 0$, encontramos uma tripla válida.
- Se a soma for $< 0$, precisamos de um valor maior, logo incrementamos `left`.
- Se a soma for $> 0$, precisamos de um valor menor, logo decrementamos `right`.

4. **Descarte de Duplicatas:** Sempre que o elemento fixado ou os ponteiros apontarem para valores idênticos aos anteriores, saltamos esses elementos para evitar triplas repetidas.

### Casos de Borda (Edge Cases)

- **Menos de 3 elementos:** Retorna `[]`.
- **Todos os elementos positivos ou todos negativos:** Retorna `[]`.
- **Múltiplos zeros:** `[0, 0, 0, 0]` deve retornar apenas uma tripla `[[0, 0, 0]]`.

### Solução 1: Simples (Força Bruta com Conjunto de Deduplicação)

Testa todas as combinações de três índices possíveis ($O(n^3)$) e usa um `Set` de strings para evitar duplicatas no resultado. Valide a resposta em `./index.ts -> threeSum()`.

#### Análise de Complexidade (Big O)

- **Time Complexity:** $O(n^3)$ — possui três loops aninhados para testar todas as combinações de três elementos.
- **Space Complexity:** $O(k)$ — onde $k$ é o número de triplas únicas armazenadas no `Set` para evitar duplicatas.

### Solução 2: Mais Eficiente (Ordenação + Two Pointers)

Aplica o padrão de dois ponteiros sobre o array ordenado para reduzir a busca dos dois últimos elementos de $O(n^2)$ para $O(n)$, trazendo a complexidade total para $O(n^2)$. Valide a resposta em `./index.ts -> threeSumV2()`.

#### Análise de Complexidade (Big O)

- **Time Complexity:** $O(n^2)$ — ordenar leva $O(n \log n)$ e o loop principal roda $n$ vezes com uma varredura interna de dois ponteiros $O(n)$, resultando em $O(n^2)$.
- **Space Complexity:** $O(1)$ ou $O(n)$ — depende do algoritmo de ordenação interno da engine V8 (Timsort utiliza memória auxiliar $O(n)$).

### Observação

A chave da Solução 2 está na eliminação ativa de duplicatas durante a própria varredura (`while (nums[left] === nums[left - 1])`), em vez de delegar a filtragem a uma estrutura de dados posterior como `Set`. Isso evita a criação de strings temporárias e alocações desnecessárias na memória Heap do Node.js.
