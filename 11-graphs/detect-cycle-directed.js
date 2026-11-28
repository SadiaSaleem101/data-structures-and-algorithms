
function hasCycle(graph) {
  const visited = new Set();
  const path = new Set();

  function dfs(vertex) {
    visited.add(vertex);
    path.add(vertex);

    for (const neighbor of graph.get(vertex) || []) {
      // Neighbor is already in the current DFS path.
      if (path.has(neighbor)) {
        return true;
      }

      if (!visited.has(neighbor)) {
        if (dfs(neighbor)) {
          return true;
        }
      }
    }

    // Finished exploring this vertex.
    path.delete(vertex);

    return false;
  }

  // Check all components.
  for (const vertex of graph.keys()) {
    if (!visited.has(vertex)) {
      if (dfs(vertex)) {
        return true;
      }
    }
  }

  return false;
}

// Directed graph
const graph = new Map([
  ["A", ["B"]],
  ["B", ["C"]],
  ["C", ["A"]],
  ["D", []]
]);

console.log(hasCycle(graph));
// Output: true
