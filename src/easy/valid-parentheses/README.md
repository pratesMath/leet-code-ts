Given a string s containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.

An input string is valid if:

1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

Example 1:

```TXT
  Input: s = "()"
  Output: true
```

Example 2:

```TXT
  Input: s = "()[]{}"
  Output: true
```

Example 3:

```TXT
  Input: s = "(]"
  Output: false
```

Example 4:

```TXT
  Input: s = "([])"
  Output: true
```

Example 5:

```TXT
  Input: s = "([)]"
  Output: false
```

Constraints:

- `1 <= s.length <= 10**4`;
- `s consists of parentheses only '()[]{}'`;

---

<h2>Minha explicação</h2>

**Lógica do Algoritmo**
Para resolver este problema, a estrutura de dados ideal é uma Pilha (Stack).

1. Leitura Sequencial: Você percorre a string caractere por caractere.
2. Ao encontrar um símbolo de abertura (, [, {: Você o adiciona na pilha.
3. Ao encontrar um símbolo de fechamento ), ], }: Você remove (desempilha) o topo da pilha e verifica se ele corresponde exatamente ao par esperado.
   3.1. Se a pilha estiver vazia ao encontrar um fechamento -> Inválido (falta abertura).
   3.2. Se o item desempilhado não for o par correspondente $\rightarrow$ Inválido (ordem errada).
4. Ao terminar o loop: A pilha deve estar completamente vazia.
   4.1. Se sobrar algum elemento -> Inválido (ficou par sem fechar).

**Casos de Borda (Edge Cases)**

- Tamanho Ímpar: Uma string com tamanho ímpar jamais poderá formar pares completos (retorna false imediatamente).
- String Começando com Fechamento: Tentativa de desempilhar com pilha vazia.
- Aberturas Sem Fechamento: Exemplo "(((".

**Solução 1: Simples e Intuitiva (Mapeamento com Dicionário)**

- Esta abordagem foca em legibilidade, utilizando um objeto simples (Record) para mapear os pares e um array atuando como pilha. Validar resposta em _`index.ts -> isValid()`_.

**Solução 2: Alta Performance (Switch e Empilhamento Inverso)**

- Em Node.js/V8, podemos otimizar a execução evitando o lookup dinâmico em objetos e empilhando diretamente o caractere de fechamento esperado. Isso reduz alocações e instrução de busca. Validar resposta em _`index.ts -> isValidV2()`_.
- Por que é mais eficiente no V8?
  - O uso do switch compila para rotas de execução diretas em C++, eliminando acessos à memória dinâmica de chaves de objeto (in operator).
  - Empilhar a expectativa (o caractere de fechamento) torna a checagem no default uma simples comparação direta de igualdade estrita (===).
  - Iterar com for clássico por índice performa melhor que for...of em versões do runtime pela ausência de iteradores.
