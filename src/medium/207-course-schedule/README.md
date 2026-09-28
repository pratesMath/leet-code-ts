There are a total of numCourses courses you have to take, labeled from 0 to numCourses - 1. You are given an array prerequisites where prerequisites[i] = [ai, bi] indicates that you must take course bi first if you want to take course ai.

For example, the pair [0, 1], indicates that to take course 0 you have to first take course 1.
Return true if you can finish all courses. Otherwise, return false.

Example 1:

```TXT
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
Explanation: There are a total of 2 courses to take.
To take course 1 you should have finished course 0. So it is possible.
```

Example 2:

```TXT
Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
Output: false
Explanation: There are a total of 2 courses to take.
To take course 1 you should have finished course 0, and to take course 0 you should also have finished course 1. So it is impossible.
```

Constraints:

- 1 <= numCourses <= 2000;
- 0 <= prerequisites.length <= 5000;
- prerequisites[i].length == 2;
- 0 <= ai, bi < numCourses;
- All the pairs prerequisites[i] are unique;

<h2>Minha explicação</h2>

O desafio **207. Course Schedule** solicita determinar se é possível concluir um total de `numCourses` cursos, dadas as dependências de pré-requisitos representadas por pares `[a, b]`, onde para cursar `a` você deve ter concluído `b` previamente.

### A Lógica por Trás do Problema

Este problema modela a relação de cursos e pré-requisitos como um **Grafo Direcionado**:

- **Vértices ($V$):** Os cursos de $0$ a $numCourses - 1$.
- **Arestas Direcionadas ($E$):** As dependências $b \to a$ (concluir $b$ é pré-requisito para liberar $a$).

A pergunta principal se resume a: **O grafo possui algum ciclo direcionado?**

1. **Se houver ciclo (ex: $A \to B \to C \to A$):** É impossível concluir os cursos devido a uma dependência circular infinita (retorna `false`).
2. **Se NÃO houver ciclo (DAG - Directed Acyclic Graph):** Existe pelo menos uma sequência válida de estudo, conhecida como **Ordenação Topológica** (_Topological Sort_), permitindo concluir todos os cursos (retorna `true`).

### Casos de Borda (Edge Cases)

- **Nenhum Pré-requisito:** `prerequisites = []` $\rightarrow$ Retorna `true`.
- **Dependência Circular Direta:** `[[0, 1], [1, 0]]` $\rightarrow$ Ciclo entre 2 nós, retorna `false`.
- **Grafo Desconexo:** Cursos sem dependência misturados com componentes isolados.

### Solução 1: Simples (Recursive DFS with 3-State Coloring)

Aplica Busca em Profundidade (DFS) rastreando 3 estados para cada nó: `0` (Não visitado), `1` (Visitando no caminho atual) e `2` (Totalmente processado e livre de ciclos). Valide sua resposta em `./index.ts -> canFinish()`.

#### Big O Notation

- **Time Complexity:** $O(V + E)$ — onde $V$ é o número de cursos e $E$ é a quantidade de pré-requisitos. Cada nó e aresta são inspecionados uma única vez.
- **Space Complexity:** $O(V + E)$ — espaço alocado para a lista de adjacências e até $O(V)$ na pilha de execução (_call stack_) no pior caso de grafo linear.

### Solução 2: Mais Eficiente (BFS with Kahn's Algorithm)

Utiliza o **Algoritmo de Kahn** (Busca em Largura baseada em Grau de Entrada - _In-Degree_). Processamos continuamente os cursos que não possuem pré-requisitos pendentes (`inDegree === 0`). Valide sua resposta em `./index.ts -> canFinish()`.

#### Big O Notation

- **Time Complexity:** $O(V + E)$ — processa todos os vértices e reduz as arestas exatamente uma vez em tempo linear.
- **Space Complexity:** $O(V + E)$ — utiliza memória Heap para armazenar a lista de adjacências e o vetor de graus de entrada, eliminando qualquer risco de estouro de pilha recursiva (_stack overflow_).

### Observações

1. **Por que o Algoritmo de Kahn (BFS) se destaca?** Diferente do DFS, o algoritmo de Kahn gerencia a travessia iterativamente na Heap do Node.js. Além disso, a sequência em que os nós saem da `queue` em Kahn já entrega a **Ordenação Topológica** pronta.
2. **Representação da Entrada:** Muitos candidatos se confundem com a ordem do vetor `[a, b]`. Repare que a aresta é $b \to a$ ($b$ aponta para $a$), pois concluir $b$ abre o caminho para $a$. Estruturar a lista de adjacência nessa direção é crucial para o correto cálculo do grau de entrada.
