class Graph {
  constructor(directed = false) {
    this.adjList = new Map();
    this.directed = directed;
  }

  addVertex(v) {
    if (!this.adjList.has(v)) {
      this.adjList.set(v, []);
    }
  }

  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);

    this.adjList.get(v1).push(v2);
    if (!this.directed) {
      this.adjList.get(v2).push(v1);
    }
  }

  removeEdge(v1, v2) {
    this.adjList.set(v1, this.adjList.get(v1).filter(v => v !== v2));
    if (!this.directed) {
      this.adjList.set(v2, this.adjList.get(v2).filter(v => v !== v1));
    }
  }

  hasEdge(v1, v2) {
    return this.adjList.has(v1) && this.adjList.get(v1).includes(v2);
  }

  printGraph() {
    for (let [v, neighbors] of this.adjList) {
      console.log(`${v} -> ${neighbors.join(", ")}`);
    }
  }

  dfs(start) {
    const visited = new Set();
    const result = [];

    const visit = (v) => {
      visited.add(v);
      result.push(v);

      for (let n of this.adjList.get(v)) {
        if (!visited.has(n)) {
          visit(n);
        }
      }
    };

    visit(start);
    console.log("DFS order:", result.join(" -> "));
  }

  bfs(start) {
    const visited = new Set([start]);
    const queue = [start];
    const result = [];

    while (queue.length) {
      const v = queue.shift();
      result.push(v);

      for (let n of this.adjList.get(v)) {
        if (!visited.has(n)) {
          visited.add(n);
          queue.push(n);
        }
      }
    }

    console.log("BFS order:", result.join(" -> "));
  }
}

// ===== Testing code goes AFTER the class =====

const graph = new Graph(false); // undirected graph

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");

console.log("Graph:");
graph.printGraph();

graph.dfs("A");
graph.bfs("A");
