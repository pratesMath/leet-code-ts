A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string s, return true if it is a palindrome, or false otherwise.

Example 1:

```TXT
Input: s = "A man, a plan, a canal: Panama"
Output: true
Explanation: "amanaplanacanalpanama" is a palindrome.
```

Example 2:

```TXT
Input: s = "race a car"
Output: false
Explanation: "raceacar" is not a palindrome.
```

Example 3:

```TXT
Input: s = " "
Output: true
Explanation: s is an empty string "" after removing non-alphanumeric characters.
Since an empty string reads the same forward and backward, it is a palindrome.
```

Constraints:

- `1 <= s.length <= 2 * 10**5`;
- s consists only of printable ASCII characters;

---

<h2>Minha explicação</h2>

O desafio "125. Valid Palindrome" exige identificar se uma frase lê-se exatamente da mesma forma de trás para a frente após duas etapas de higienização: converter todas as letras maiúsculas em minúsculas e remover todos os caracteres que não sejam alfanuméricos (mantendo apenas letras e números).

**A Lógica por Trás do Problema**
Este problema testa o padrão fundamental de Dois Ponteiros (Two Pointers).

A verificação da simetria exige comparar as pontas de uma sequência:

1. Um ponteiro começa no início do texto (esquerda = 0).
2. O outro ponteiro começa no final do texto (direita = texto.length - 1).
3. Avançamos o ponteiro da esquerda para a direita e o da direita para a esquerda, ignorando caracteres inválidos (espaços, pontuações, símbolos).
4. Em cada passo válido, comparamos se os dois caracteres apontados são idênticos (ignorando diferença entre maiúsculas e minúsculas).
5. Se em algum momento os caracteres forem diferentes, o texto não é um palíndromo. Se os ponteiros se cruzarem sem divergências, a string é válida.

**Casos de Borda (Edge Cases)**

- String Vazia ou Apenas com Símbolos: Exemplo " ". Após remover a pontuação, o resultado é uma string vazia "", que por definição é um palíndromo válido (retorna true).
- Caracteres Numéricos: Números devem ser mantidos e comparados normalmente (ex: "0P" não é palíndromo).

**Solução 1: Simples (Expressão Regular + Inversão de String)**

Nesta abordagem, o texto é limpo com uma expressão regular (Regex) e depois invertido usando métodos nativos de Array (split, reverse, join). Valide a resposta em _`./index.ts -> isPalindrome()`_.

- Complexidade de Tempo: $O(n)$ — percorre a string para aplicação da Regex e para as operações de array
- Complexidade de Espaço: $O(n)$ — cria várias alocações intermediárias na memória (a string limpa, o array de caracteres e a nova string invertida).

**Solução 2: Mais Eficiente (Dois Ponteiros sem Alocação de Memória)**

Esta solução varre a string original diretamente. Utiliza os códigos ASCII para checar caracteres alfanuméricos em tempo constante sem alocar novas strings ou usar expressões regulares pesadas. Valide a resposta em _`./index.ts -> isPalindromeV2()`_.

- Complexidade de Tempo: $O(n)$ — cada caractere é inspecionado no máximo uma vez pelos ponteiros.
- Complexidade de Espaço: $O(1)$ — roda em espaço de memória constante, sem alocação de novas strings, arrays ou buffers intermediários.

**Por que a Solução 2 é ""melhor""?**

- A Solução 1 é concisa, mas no Node.js métodos como `replace(/[^a-z0-9]/g, '')` e `split('').reverse().join('')` geram múltiplos objetos no heap para o Garbage Collector limpar.
- A Solução 2 atinge o desempenho máximo ao iterar diretamente sobre a string original sem qualquer nova alocação de memória.
