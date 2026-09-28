You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.

Example 1:

```TXT
Input: s = "ABAB", k = 2
Output: 4
Explanation: Replace the two 'A's with two 'B's or vice versa.
```

Example 2:

```TXT
Input: s = "AABABBA", k = 1
Output: 4
Explanation: Replace the one 'A' in the middle with 'B' and form "AABBBBA".
The substring "BBBB" has the longest repeating letters, which is 4.
There may exists other ways to achieve this answer too.
```

Constraints:

- `1 <= s.length <= 10**5`;
- s consists of only uppercase English letters;
- `0 <= k <= s.length`;

<h2>Minha explicação</h2>

O desafio **424. Longest Repeating Character Replacement** exige encontrar o comprimento da maior substring composta por um único caractere repetido, permitindo que você substitua até $k$ caracteres por qualquer outra letra maiúscula do alfabeto.

### A Lógica por Trás do Problema

Este é o exemplo mais avançado do padrão de **Janela Deslizante (_Sliding Window_)**.

A chave matemática para determinar se uma janela contígua definida pelos ponteiros `left` e `right` é **válida** reside na seguinte equação:

$$\text{Tamanho da Janela} - \text{Frequência do Caractere Mais Comum} \le k$$

Onde:

- $\text{Tamanho da Janela} = right - left + 1$
- $\text{Frequência do Caractere Mais Comum}$: É a quantidade de ocorrências da letra que mais se repete dentro dessa janela atual.
- A diferença $(\text{Tamanho da Janela} - \text{Frequência Máxima})$ representa exatamente o número de caracteres "estranhos" que precisamos **substituir** para transformar toda a janela em uma única letra repetida.

#### Funcionamento da Janela:

1. Expandimos a janela movendo `right` da esquerda para a direita e atualizando a frequência do caractere atual.
2. Se a contagem de substituições necessárias for $\le k$, a janela é válida e tentamos registrar seu tamanho máximo.
3. Se as substituições necessárias superarem $k$, a janela tornou-se inválida. Precisamos deslocar o ponteiro `left` para a direita para reduzir o escopo da janela.

### Casos de Borda (Edge Cases)

- **$k$ Maior que o Tamanho da String ($k \ge s.length$):** Podemos trocar todos os caracteres; o retorno será o próprio `s.length`.
- **String com Apenas Uma Letra Repetida (`"AAAA"`):** Nenhuma substituição é necessária; retorna `s.length`.
- **$k = 0$:** Nenhuma substituição é permitida; o problema se reduz a encontrar a maior sequência contínua de caracteres idênticos.

### Solução 1: Simples (Explicit Sliding Window with Map)

Utiliza um `Map` para armazenar as frequências e refaz a busca pelo caractere mais frequente caso a janela precise encolher no loop `while`.

#### Big O Notation

- **Time Complexity:** $O(26 \cdot N) = O(N)$ — no pior caso, varre um mapa de no máximo 26 caracteres alfabéticos em cada contração de janela.
- **Space Complexity:** $O(26) = O(1)$ — aloca um `Map` contendo no máximo 26 chaves para as letras maiúsculas do alfabeto inglês.

### Solução 2: Mais Eficiente / Produção (Non-Shrinking Window Trick com Array Fixo)

Aplica o truque da **Janela Não-Decrecente**: não precisamos recalcular ou diminuir a variável `maxFrequency` ao encolher a janela. A janela só precisa crescer se encontrarmos uma frequência absoluta **maior** do que a maior já registrada até então.

#### Big O Notation

- **Time Complexity:** $O(N)$ estrito — realiza uma única passagem linear pela string, sem loops internos ou recalculo de mapas.
- **Space Complexity:** $O(1)$ — utiliza `Int32Array(26)` alocado estaticamente na memória Heap do Node.js, com zero overhead de Garbage Collection.

### Observações

1. **Por que não precisamos rebaixar `maxFrequency`?**
   O objetivo é encontrar a **maior** janela possível. Se uma janela de tamanho $M$ já foi alcançada, só temos interesse em janelas de tamanho $M + 1$ ou maior. Para atingir um tamanho maior, a frequência do caractere dominante necessariamente precisará **superar** o valor de `maxFrequency` histórico. Portanto, manter `maxFrequency` sem decrementar durante o `left++` é matematicamente correto e economiza computação desnecessária.
2. **Desempenho com `Int32Array`:** Substituir o `Map` por `Int32Array(26)` na Solução 2 garante alocação contígua na memória, eliminando custo de lookup dinâmico de objetos no V8 Engine.
