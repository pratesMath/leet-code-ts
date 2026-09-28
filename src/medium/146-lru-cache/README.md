Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

Implement the LRUCache class:

- LRUCache(int capacity) Initialize the LRU cache with positive size capacity.
- int get(int key) Return the value of the key if the key exists, otherwise return -1.
- void put(int key, int value) Update the value of the key if the key exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.

The functions get and put must each run in O(1) average time complexity.

Example 1:

Input

```TXT
["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
[[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
Output
[null, null, null, 1, null, -1, null, -1, 3, 4]

Explanation
LRUCache lRUCache = new LRUCache(2);
lRUCache.put(1, 1); // cache is {1=1}
lRUCache.put(2, 2); // cache is {1=1, 2=2}
lRUCache.get(1); // return 1
lRUCache.put(3, 3); // LRU key was 2, evicts key 2, cache is {1=1, 3=3}
lRUCache.get(2); // returns -1 (not found)
lRUCache.put(4, 4); // LRU key was 1, evicts key 1, cache is {4=4, 3=3}
lRUCache.get(1); // return -1 (not found)
lRUCache.get(3); // return 3
lRUCache.get(4); // return 4
```

Constraints:

- `1 <= capacity <= 3000`;
- `0 <= key <= 10**4`;
- `0 <= value <= 10**5`;
- At most `2 * 10**5` calls will be made to get and put;

<h2>Minha explicação</h2>

O desafio **146. LRU Cache** exige o projeto e a implementação de uma estrutura de dados de cache com a política **Least Recently Used (LRU)**.

A classe `LRUCache` deve responder a duas operações principais em tempo constante $O(1)$:

- `get(key)`: Retorna o valor associado à chave se ela existir no cache; caso contrário, retorna `-1`. O acesso transforma esse item no "mais recentemente utilizado".
- `put(key, value)`: Insere ou atualiza o valor correspondente à chave. Se a capacidade máxima do cache for atingida, o item "menos recentemente utilizado" (_Least Recently Used_) deve ser removido antes de inserir o novo.

### A Lógica por Trás do Problema

Para alcançar complexidade $O(1)$ estrita tanto para busca quanto para atualização e remoção de ordem de prioridade, precisamos combinar duas estruturas de dados:

1. **Hash Map (`Map`):** Garante acesso instantâneo $O(1)$ ao nó armazenado a partir de sua chave.
2. **Lista Duplamente Encadeada (_Doubly Linked List_):** Permite remover e inserir elementos na cabeça (_Head_) ou na cauda (_Tail_) da lista em $O(1)$ sem necessitar do deslocamento de elementos em memória.

#### Funcionamento da Lista Duplamente Encadeada com Nós Fictícios (_Dummy Nodes_)

- **Cabeça Fictícia (_Dummy Head_):** O elemento imediatamente após a cabeça representa o item **Mais Recentemente Utilizado (MRU)**.
- **Cauda Fictícia (_Dummy Tail_):** O elemento imediatamente antes da cauda representa o item **Menos Recentemente Utilizado (LRU)**.
- Sempre que um item é acessado ou atualizado, ele é desvinculado de sua posição atual na lista e movido para logo após o _Dummy Head_.
- Quando o cache atinge a capacidade total e um novo elemento é inserido, o nó anterior ao _Dummy Tail_ é removido da lista e apagado do `Map`.

### Casos de Borda (Edge Cases)

- **Atualização de Chave Existente:** Não deve estourar a capacidade do cache nem duplicar registros no `Map`.
- **Capacidade Igual a 1:** Deve despejar e substituir o único item a cada inserção sem quebrar ponteiros `null`.
- **Chaves Não Encontradas:** Retornar `-1` sem alterar a ordem de prioridade dos itens existentes.

### Solução 1: Simples (Usando as Propriedades Nativas do JavaScript/TypeScript `Map`)

No ecossistema do Node.js, a estrutura nativa `Map` preserva a ordem de inserção das chaves. Ao deletar uma chave e re-inseri-la, ela é movida para o final da fila de iteração do `Map`. Valide sua resposta em `index.ts -> LRUCache`.

#### Big O Notation

- **Time Complexity:**
- `get`: $O(1)$ amortizado — remoção e inserção na tabela Hash do V8.
- `put`: $O(1)$ amortizado — busca, deleção e inserção de chave.

- **Space Complexity:** $O(C)$ — onde $C$ é a capacidade do cache.

### Solução 2: Mais Eficiente (Doubly Linked List + Hash Map Manual)

Implementação clássica com ponteiros explícitos (`prev` e `next`), eliminando dependências das especificações internas de iteradores da linguagem. Valide sua resposta em `index.ts -> LRUCacheV2`.

#### Big O Notation

- **Time Complexity:**
- `get`: $O(1)$ estrito — reconexão direta de 4 ponteiros de memória e um lookup de Hash Map.
- `put`: $O(1)$ estrito — inserção/remoção de nós sem repetição de loops ou varreduras de iteradores.

- **Space Complexity:** $O(C)$ — onde $C$ é a capacidade do cache alocada nos nós da lista e no `Map`.

### Observações

1. **Garantia da Lista Duplamente Encadeada:** Usar uma lista **duplamente** encadeada (e não simples) é indispensável para remover um nó arbitrário em $O(1)$. Se tivéssemos apenas o ponteiro `next`, seria necessário percorrer a lista para encontrar o pai do nó a ser removido, degradando a operação para $O(N)$.
2. **Utilidade dos Nós Fictícios (_Dummy Head/Tail_):** Eles eliminam completamente a necessidade de checar `if (head === null)` ou `if (node === tail)` durante as operações de inserção/remocao. Isso reduz branchings condicionais no V8 e previne erros comuns de mutação de referência `null` sob estresse de produção.
