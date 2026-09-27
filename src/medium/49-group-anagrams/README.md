Given an array of strings strs, group the anagrams together. You can return the answer in any order.

Example 1:

```TXT
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Explanation:

There is no string in strs that can be rearranged to form "bat".
The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.
```

Example 2:

```TXT
Input: strs = [""]
Output: [[""]]
```

Example 3:

```TXT
Input: strs = ["a"]
Output: [["a"]]
```

Constraints:

- `1 <= strs.length <= 10**4`;
- `0 <= strs[i].length <= 100`;
- strs[i] consists of lowercase English letters;

<h2>Minha explicação</h2>

O desafio **49. Group Anagrams** consiste em agrupar palavras de uma lista de strings (`strs`) que sejam anagramas entre si. Duas palavras são anagramas se contêm exatamente os mesmos caracteres nas mesmas frequências, mudando apenas a ordem de apresentação.

### A Lógica por Trás do Problema

A chave para agrupar elementos com características em comum em um mapa ($O(1)$ lookup) é criar uma **chave canônica (única)** que represente a "assinatura" de um anagrama.

Como todas as palavras de um mesmo grupo de anagramas possuem as mesmas letras nas mesmas quantidades, qualquer representação que padronize esses caracteres servirá de chave no `Map<string, string[]>`:

1. **Abordagem por Ordenação de String:** Se ordenarmos as letras de `"eat"`, `"tea"` e `"ate"`, todas se transformam em `"aet"`. Usamos essa string ordenada como chave do dicionário.
2. **Abordagem por Frequência de Caracteres:** Em vez de ordenar, contamos a frequência de cada letra de `'a'` a `'z'` (array de 26 posições). A sequência de contagens (ex: `1#0#0...#1#1`) funciona como uma assinatura única sem o custo de ordenação.

### Casos de Borda (Edge Cases)

- **Array com String Vazia:** `strs = [""]` $\rightarrow$ Retorna `[[""]]`.
- **String de Um Único Caractere:** `strs = ["a"]` $\rightarrow$ Retorna `[["a"]]`.
- **Nenhum Anagrama Formado:** `strs = ["a", "b", "c"]` $\rightarrow$ Retorna `[["a"], ["b"], ["c"]]`.

### Solução 1: Simples (String Sorting as Map Key)

Ordena cada palavra individualmente em ordem alfabética para usá-la como chave do `Map`. Valide a resposta em `./index.ts -> groupAnagrams()`.

#### Big O Notation

- **Time Complexity:** $O(N \cdot K \log K)$, onde $N$ é o número de palavras no array `strs` e $K$ é o comprimento máximo de uma palavra. A ordenação de cada palavra leva $O(K \log K)$.
- **Space Complexity:** $O(N \cdot K)$ — memória necessária para armazenar as palavras agrupadas e as chaves dentro do `Map`.

### Solução 2: Mais Eficiente (Character Frequency Array as Map Key)

Substitui a ordenação $O(K \log K)$ por uma contagem linear $O(K)$ das letras da palavra usando uma tabela fixa de 26 posições.

#### Big O Notation

- **Time Complexity:** $O(N \cdot K)$, onde $N$ é a quantidade de strings e $K$ é a extensão máxima de uma string. A contagem de caracteres roda em tempo linear estrito em relação ao tamanho da palavra.
- **Space Complexity:** $O(N \cdot K)$ — espaço alocado para armazenar as chaves de frequência e a estrutura final agrupada no Heap.

### Observação

1. **Trade-off da Chave:** A Solução 1 é muito limpa, mas quando as strings de entrada são longas ($K \gg 26$), a ordenação $O(K \log K)$ degrada a performance de CPU. A Solução 2 substitui a ordenação por contagem linear $O(K)$, resultando em ganho significativo de throughput.
2. **Uso do Delimitador (`#`):** Na Solução 2, utilizar `count.join('#')` previne colisões de chaves. Por exemplo, sem o delimitador, as frequências `[1, 11, 0]` e `[11, 1, 0]` gerariam a mesma string `"1110"`, causando agrupamento indevido de palavras que não são anagramas.
