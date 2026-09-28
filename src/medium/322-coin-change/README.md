You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.

You may assume that you have an infinite number of each kind of coin.

Example 1:

```TXT
Input: coins = [1,2,5], amount = 11
Output: 3
Explanation: 11 = 5 + 5 + 1
```

Example 2:

```TXT
Input: coins = [2], amount = 3
Output: -1
```

Example 3:

```TXT
Input: coins = [1], amount = 0
Output: 0
```

Constraints:

- `1 <= coins.length <= 12`;
- `1 <= coins[i] <= 2**31 - 1`;
- `0 <= amount <= 10**4`;

<h2>Minha explicação</h2>

O desafio **322. Coin Change** pede para encontrar o número **mínimo** de moedas necessárias para compor um determinado valor `amount`, utilizando uma lista de moedas com diferentes denominações (`coins`). Caso seja impossível formar esse valor com qualquer combinação das moedas fornecidas, o retorno deve ser `-1`. Cada moeda pode ser usada um número ilimitado de vezes.

### A Lógica por Trás do Problema

Este é o problema fundamental para entender **Programação Dinâmica (DP)** e o problema da **Mochila Ilimitada** (_Unbounded Knapsack_).

A escolha ambiciosa (_Greedy_) de sempre pegar a maior moeda possível **não funciona** aqui. Por exemplo: para `coins = [1, 3, 4, 5]` e `amount = 7`:

- Uma abordagem gulosa pegaria $5 + 1 + 1 = 3$ moedas.
- A solução ótima é $4 + 3 = 2$ moedas.

#### A Relação de Recorrência

Para descobrir o menor número de moedas para um valor $i$, testamos todas as moedas $c \in \text{coins}$ válidas ($c \le i$). Se usarmos a moeda $c$, o problema se reduz a encontrar o menor número de moedas para o valor restante $(i - c)$:

$$\text{dp}[i] = \min_{c \in \text{coins}} (1 + \text{dp}[i - c])$$

- **Caso Base:** $\text{dp}[0] = 0$ (são necessárias $0$ moedas para compor o valor $0$).
- **Estado Inicial:** Inicializamos todas as posições com um valor "infinito" (como `amount + 1`).

### Casos de Borda (Edge Cases)

- **Valor Nulo:** `amount = 0` $\rightarrow$ Retorna `0`.
- **Impossibilidade de Troco:** Exemplo `coins = [2]`, `amount = 3` $\rightarrow$ Não há combinação válida, retorna `-1`.
- **Moedas Maiores que o Valor:** Moedas com valor individual maior do que `amount` devem ser ignoradas.

### Solução 1: Simples (Top-Down Recursion with Memoization)

Divide o problema recursivamente de cima para baixo (_Top-Down_), utilizando uma tabela de memorização para evitar recomputar os mesmos subproblemas. Valide a resposta em `./index.ts -> coinChange()`.

#### Big O Notation

- **Time Complexity:** $O(S \times N)$ — onde $S$ é o valor `amount` e $N$ é o número de moedas. Existem no máximo $S$ subproblemas, e para cada um iteramos por $N$ moedas.
- **Space Complexity:** $O(S)$ — memória utilizada pela tabela de memorização (`Map`) e pela profundidade máxima da pilha de recursão (_call stack_).

### Solução 2: Mais Eficiente / Produção (Bottom-Up Tabulation DP)

Resolve o problema de forma iterativa da base para o topo (_Bottom-Up_), construindo uma tabela unidimensional `dp` de tamanho `amount + 1`. Valide a resposta em `./index.ts -> coinChangeV2()`.

#### Big O Notation

- **Time Complexity:** $O(S \times N)$ — onde $S$ é o `amount` e $N$ é a quantidade de moedas em `coins`. Dois loops aninhados determinam a execução estrita.
- **Space Complexity:** $O(S)$ — aloca apenas um array fixo de tamanho `amount + 1` na memória Heap, com zero overhead de pilha de chamadas.

### Observações

1. **Top-Down vs. Bottom-Up:** A **Solução 2** (Bottom-Up) é a preferida em sistemas reais Node.js. Por ser puramente iterativa, ela elimina o risco de `RangeError: Maximum call stack size exceeded` para valores elevados de `amount` (ex: $amount = 10^4$).
2. **Escolha do Valor Sentinela:** Preencher o array `dp` com `amount + 1` (em vez de `Infinity`) é uma otimização técnica. Como o número máximo de moedas necessárias nunca excederá `amount` (usando moedas de valor $1$), `amount + 1` funciona como uma flag segura que evita conversões imprecisas de ponto flutuante na V8 Engine.
