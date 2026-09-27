Given a string s, find the length of the longest substring without duplicate characters.

Example 1:

```TXT
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with the length of 3. Note that "bca" and "cab" are also correct answers.
```

Example 2:

```TXT
Input: s = "bbbbb"
Output: 1
Explanation: The answer is "b", with the length of 1.
```

Example 3:

```TXT
Input: s = "pwwkew"
Output: 3
Explanation: The answer is "wke", with the length of 3.
Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.
```

Constraints:

- `0 <= s.length <= 10**5`;
- s consists of English letters, digits, symbols and spaces;

---

<h2> Minha explicação</h2>

O desafio **3. Longest Substring Without Repeating Characters** consiste em encontrar a maior sequência contínua de caracteres (substring) dentro de uma string `s` que não contenha nenhum caractere duplicado.

É importante diferenciar **substring** (uma sequência contínua e ininterrupta de caracteres) de **subsequência** (que pode pular caracteres intermediários). Por exemplo, em `"pwwkew"`, `"wke"` é uma substring válida, enquanto `"pwke"` é apenas uma subsequência.

### A Lógica por Trás do Problema

Este é o problema definitivo para aprender o padrão de **Janela Deslizante (_Sliding Window_)**.

1. **Dois Ponteiros:** Mantemos uma "janela" móvel definida por dois ponteiros:

- `left`: O início da substring atual sem repetições.
- `right`: O fim da substring atual (o caractere que estamos inspecionando no momento).

2. **Expansão da Janela:** Avançamos o ponteiro `right` caractere por caractere.
3. **Contração/Ajuste da Janela:** Se o caractere apontado por `right` já existir dentro da janela atual, significa que temos uma duplicação. Precisamos mover o ponteiro `left` para a direita até que a duplicata seja removida do escopo da janela.
4. **Cálculo do Tamanho:** A cada iteração válida, o tamanho da janela é $right - left + 1$. O resultado final será o maior tamanho registrado ao longo da varredura.

### Casos de Borda (Edge Cases)

- **String Vazia:** `s = ""` $\rightarrow$ Retorna `0`.

- **String com 1 Caractere:** `s = "a"` $\rightarrow$ Retorna `1`.
- **Todos os Caracteres Repetidos:** `s = "bbbbb"` $\rightarrow$ Retorna `1`.

- **Todos os Caracteres Únicos:** `s = "abcdef"` $\rightarrow$ Retorna `s.length`.

### Solução 1: Simples (Sliding Window com `Set`)

Usa uma estrutura de `Set` para rastrear os caracteres atualmente contidos na janela. Se uma duplicata for encontrada, o ponteiro `left` avança passo a passo no loop `while` removendo os caracteres antigos do `Set`.

#### Análise de Complexidade (Big O Notation)

- **Complexidade de Tempo:** $O(n)$ — Embora exista um loop `while` interno, cada caractere será inserido no `Set` uma vez pelo `right` e removido no máximo uma vez pelo `left`. No pior caso, são executadas $2n$ operações, resultando em tempo linear $O(n)$.
- **Complexidade de Espaço:** $O(\min(m, n))$ — onde $m$ é o tamanho do conjunto de caracteres do alfabeto (charset) e $n$ é o comprimento da string. O `Set` armazenará no máximo $m$ elementos únicos simultaneamente.

### Solução 2: Mais Eficiente (Sliding Window com `Map` e Salto Direto de Índice)

Em vez de contrair a janela passo a passo em um loop `while`, armazenamos o **último índice visto** de cada caractere em um `Map`. Ao encontrar uma duplicata, podemos "saltar" o ponteiro `left` diretamente para a posição seguinte à última ocorrência daquele caractere.

#### Análise de Complexidade (Big O Notation)

- **Complexidade de Tempo:** $O(n)$ estrito — Realiza uma única passagem linear pela string de entrada. Não possui loops internos.
- **Complexidade de Espaço:** $O(\min(m, n))$ — O `Map` armazena até $m$ chaves (número total de caracteres distintos no conjunto de entrada ASCII/Unicode).

### Por que a Solução 2 é melhor?

1. **Garantia de $N$ iterações:** A Solução 1 realiza no pior caso $2n$ passos (avança `right` $n$ vezes e `left` $n$ vezes). A Solução 2 garante exatamente $n$ iterações ao recalcular `left` diretamente com `Math.max()`.
2. **Comportamento com Caracteres Fora do Escopo Atual:** O uso de `Math.max(left, lastSeenMap.get(currentChar)! + 1)` garante que o ponteiro `left` nunca "volte no tempo" ao encontrar um caractere que foi visto no passado, mas que já está fora da janela atual (exemplo de teste: `"abba"`).
