
function dfs(graph, start) {
  const visited = new Set();
  const result = [];

  function traverse(vertex) {
    visited.add(vertex);
    result.push(vertex);

    for (const neighbor of graph.get(vertex) || []) {
      if (!visited.has(neighbor)) {
        traverse(neighbor);
      }
    }
  }

  traverse(start);

  return result;
}

// Create an adjacency list
const graph = new Map([
  ["A", ["B", "C"]],
  ["B", ["A", "D", "E"]],
  ["C", ["A", "F"]],
  ["D", ["B"]],
  ["E", ["B"]],
  ["F", ["C"]]
]);

console.log(dfs(graph, "A"));
