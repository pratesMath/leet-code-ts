Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i].

The product of any prefix or suffix of nums is guaranteed to fit in a 32-bit integer.

You must write an algorithm that runs in O(n) time and without using the division operation.

Example 1:

```TXT
Input: nums = [1,2,3,4]
Output: [24,12,8,6]
```

Example 2:

```TXT
Input: nums = [-1,1,0,-3,3]
Output: [0,0,9,0,0]
```

Constraints:

- `2 <= nums.length <= 10**5`;
- `-30 <= nums[i] <= 30`;
- The input is generated such that answer[i] is guaranteed to fit in a 32-bit integer;

Follow up: Can you solve the problem in O(1) extra space complexity? (The output array does not count as extra space for space complexity analysis.)

<h2>Minha explicação</h2>

O desafio **238. Product of Array Except Self** consiste em retornar um array `answer` onde cada posição `answer[i]` seja igual ao produto de todos os elementos do array de entrada `nums`, **exceto** o próprio `nums[i]`.

As duas restrições cruciais do problema são:

1. **Sem Divisão:** É expressamente proibido utilizar a operação de divisão `/`.
2. **Tempo Linear:** O algoritmo deve rodar em tempo $O(n)$.

### A Lógica por Trás do Problema

Se a divisão fosse permitida, bastaria calcular o produto total de todos os números e dividir por `nums[i]`. Sem o operador de divisão, precisamos quebrar a multiplicação de cada posição em duas partes independentes:

$$\text{resultado}[i] = (\text{produto de todos os elementos à esquerda de } i) \times (\text{produto de todos os elementos à direita de } i)$$

1. **Produtos de Prefixo (_Prefix Products_):** Para um determinado elemento na posição $i$, o produto acumulado de todos os valores à sua esquerda.
2. **Produtos de Sufixo (_Suffix Products_):** Para o mesmo elemento na posição $i$, o produto acumulado de todos os valores à sua direita.

A combinação dessas duas varreduras (uma da esquerda para a direita e outra da direita para a esquerda) resulta no produto completo de cada posição excluindo o elemento atual.

### Casos de Borda (Edge Cases)

- **Um Único Zero no Array:** Exemplo `[1, 2, 0, 4]` $\rightarrow$ O resultado no índice do zero será a multiplicação de todos os outros números (`8`), enquanto todos os outros índices resultarão em `0`.
- **Múltiplos Zeros no Array:** Exemplo `[0, 1, 0, 3]` $\rightarrow$ Todos os índices do array resultante serão `0`.
- **Valores Negativos:** Os produtos acumulados devem manter a regra de sinais dos números inteiros sem estouro de precisão.

### Solução 1: Simples (Auxiliary Prefix & Suffix Arrays)

Utiliza dois arrays auxiliares explícitos: `prefixProducts` para armazenar o acúmulo da esquerda e `suffixProducts` para o acúmulo da direita. Valide a resposta em `./index.ts -> productExceptSelf()`.

#### Big O Notation

- **Time Complexity:** $O(n)$ — realiza 3 passagens lineares independentes pelo array de tamanho $n$.
- **Space Complexity:** $O(n)$ — aloca dois arrays auxiliares adicionais (`prefixProducts` e `suffixProducts`) na memória Heap.

### Solução 2: Mais Eficiente (O(1) Auxiliary Space Solution)

Elimina os dois arrays auxiliares. A primeira passagem armazena os produtos de prefixo diretamente dentro do array de resultado final `result`. A segunda passagem varre o array de trás para frente multiplicando o valor armazenado por uma variável acumuladora `runningSuffixProduct`. Valide a resposta em `./index.ts -> productExceptSelfV2()`.

#### Big O Notation

- **Time Complexity:** $O(n)$ — realiza exatamente duas passagens lineares pelo array.
- **Space Complexity:** $O(1)$ espaço auxiliar — por convenção, o array de retorno `result` não é contabilizado na análise de complexidade de espaço. Nenhuma outra estrutura dinamicamente alocada é utilizada.

### Observações

1. **Manejo Elegante do Zero:** Note que a lógica da **Solução 2** trata automaticamente presenças de zero sem exigir blocos condicionais do tipo `if (nums[i] === 0)`. O próprio acúmulo por propagação zera as posições adequadas e isola o único elemento sem zero.
2. **Eficiência de Memória no V8 Engine:** Ao reutilizar o array de saída e empregar apenas uma variável escalar `runningSuffixProduct`, a Solução 2 reduz substancialmente o uso de memória no Heap do Node.js, prevenindo sobrecarga de Garbage Collection em arrays com milhões de registros.
