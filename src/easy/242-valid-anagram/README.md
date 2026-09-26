Given two strings s and t, return true if t is an anagram of s, and false otherwise.

Example 1:

```TXT
Input: s = "anagram", t = "nagaram"
Output: true
```

Example 2:

```TXT
Input: s = "rat", t = "car"
Output: false
```

Constraints:

- `1 <= s.length, t.length <= 5 * 10**4`;
- s and t consist of lowercase English letters.

---

<h2>Minha explicação</h2>

O desafio "242. Valid Anagram" consiste em determinar se duas palavras/strings (s e t) são anagramas uma da outra. Um anagrama é formado reordenando as letras de uma palavra para formar outra, utilizando exatamente as mesmas letras e na mesma quantidade.

**A Lógica por Trás do Problema**
Este problema avalia a capacidade de comparar frequências de elementos em estruturas de dados.

- Validação Preliminar de Tamanho: Se as duas strings possuírem comprimentos diferentes, elas jamais poderão ser anagramas. Retorna-se false imediatamente.

- Contagem de Frequência: Cada caractere na primeira string adiciona +1 ao seu saldo. Cada caractere na segunda string subtrai -1 desse saldo.

- Balanço Zera-Zera: Se ao final da leitura das duas strings a contagem de todos os caracteres for exatamente igual a zero, significa que as duas palavras utilizam exatamente as mesmas letras na mesma quantidade.

**Casos de Borda (Edge Cases)**

- Strings de Tamanhos Diferentes: s = "a", t = "ab" $\rightarrow$ Retorna false.
- Caracteres Únicos / Repetidos: s = "aacc", t = "ccac" $\rightarrow$ Retorna false se a quantidade total de cada letra não for idêntica.
- Suporte a Unicode: Se a entrada contiver caracteres fora do alfabeto inglês simples (com acentos ou emojis), um array simples de tamanho fixo não basta e exige o uso de um Map.

**Solução 1: Simples (Ordenação)**
A abordagem mais direta converte as strings em arrays, ordena as letras em ordem alfabética e compara as duas strings resultantes. Valide a resposta em `./index.ts -> isAnagram()`.

- Complexidade de Tempo: $O(n \log n)$ — devido ao custo do algoritmo de ordenação (Array.prototype.sort).
- Complexidade de Espaço: $O(n)$ — cria novos arrays e strings intermediárias na memória.

**Solução 2: Mais Eficiente (Contagem de Frequência com Tabela Direta)**
Em vez de ordenar os dados, utilizamos um array de tamanho fixo (26 posições, correspondendo às letras de 'a' a 'z') como uma tabela Hash direta de contagem. Valide a resposta em `./index.ts -> isAnagramV2()`.

- Complexidade de Tempo: $O(n)$ — realiza apenas uma única passagem linear pelas duas strings.
- Complexidade de Espaço: $O(1)$ — utiliza um bloco de memória fixo de 26 inteiros (Int32Array(26)), independente do tamanho das strings recebidas.
