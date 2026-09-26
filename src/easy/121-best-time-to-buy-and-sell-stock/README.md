You are given an array prices where prices[i] is the price of a given stock on the ith day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.

Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

Example 1:

```TXT
	Input: prices = [7,1,5,3,6,4]
	Output: 5
	Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.
	Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
```

Example 2:

```TXT
	Input: prices = [7,6,4,3,1]
	Output: 0
	Explanation: In this case, no transactions are done and the max profit = 0.
```

Constraints:

- `1 <= prices.length <= 10**5`;
- `0 <= prices[i] <= 10**4`;

---

<h2>Minha explicação</h2>

O desafio "121. Best Time to Buy and Sell Stock" busca encontrar o lucro máximo possível ao comprar uma ação em um determinado dia e vendê-la em um dia futuro.

**A Lógica por Trás do Problema**
O grande diferencial deste problema é a restrição temporal: você só pode vender a ação em um dia posterior ao dia em que a comprou. Não é permitido "voltar no tempo".

Para maximizar a diferença $(\text{Preço de Venda} - \text{Preço de Compra})$:

1. Em qualquer dia em que decidirmos vender, a melhor escolha para a compra foi o menor preço registrado até aquele momento.
2. Conforme percorremos o array da esquerda para a direita, só precisamos manter o registro de duas variáveis:
   2.1. Preço Mínimo Encontrado: O menor valor de compra observado até o momento.
   2.2. Lucro Máximo: A maior diferença entre o preço do dia atual e o menor preço visto até agora.

**Casos de Borda (Edge Cases)**

- Preços em Queda Contínua: Ex `Exemplo 2 [7, 6, 4, 3, 1]`. O lucro máximo deve permanecer 0 (nenhuma transação vantajosa é realizada).
- Array com 1 Elemento: Como não há dia futuro para vender, o lucro retornado deve ser `0`.

**Solução 1: Simples (Força Bruta)**
Testa todas as combinações possíveis de compra e venda com dois loops aninhados. Valide a resposta em _`./index.ts -> maxProfit()`_.

- Aviso: Com a restrição $N\le 10^5$, esta solução resulta em Time Limit Exceeded (TLE) no LeetCode devido à complexidade quadrática. É útil apenas para explicar o raciocínio inicial.

- Complexidade de Tempo: $O(n^2)$ — analisa todos os pares de dias possíveis.
- Complexidade de Espaço: $O(1)$ — memória constante.

**Solução 2: Otimizada (Janela Deslizante / Passagem Única)**
Atualiza o preço mínimo de compra e o lucro máximo em uma única varredura linear do array ($O(n)$). Valide a resposta em _`./index.ts -> maxProfitV2()`_.

**Por que esta solução é ideal em Node.js / TypeScript?**
A Solução 2 executa em tempo linear estrito e não aloca estruturas de dados auxiliares (como novos arrays, sets ou maps). Isso garante execução em alta velocidade na V8 Engine do Node.js, prevenindo sobrecarga do Garbage Collector mesmo com grandes volumes de dados de entrada.
