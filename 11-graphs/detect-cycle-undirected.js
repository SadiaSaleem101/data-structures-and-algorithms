
function hasCycle(graph) {
  const visited = new Set();

  function dfs(vertex, parent) {
    visited.add(vertex);

    for (const neighbor of graph.get(vertex) || []) {
      if (!visited.has(neighbor)) {
        if (dfs(neighbor, vertex)) {
          return true;
        }
      } else if (neighbor !== parent) {
        // Visited neighbor is not the parent.
        // Therefore, a cycle exists.
        return true;
      }
    }

    return false;
  }

  // Check every component, including disconnected ones.
  for (const vertex of graph.keys()) {
    if (!visited.has(vertex)) {
      if (dfs(vertex, null)) {
        return true;
      }
    }
  }

  return false;
}

// Undirected graph
const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["A", "C"]],
  ["C", ["A", "B", "D"]],
  ["D", ["C"]]
]);

console.log(hasCycle(graph));
// Output: true
