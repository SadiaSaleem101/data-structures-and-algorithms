
function findConnectedComponents(graph) {
  const visited = new Set();
  const components = [];

  function dfs(vertex, component) {
    visited.add(vertex);
    component.push(vertex);

    for (const neighbor of graph.get(vertex) || []) {
      if (!visited.has(neighbor)) {
        dfs(neighbor, component);
      }
    }
  }

  for (const vertex of graph.keys()) {
    if (!visited.has(vertex)) {
      const component = [];

      dfs(vertex, component);

      components.push(component);
    }
  }

  return components;
}

// Undirected graph
const graph = new Map([
  ["A", ["B"]],
  ["B", ["A", "C"]],
  ["C", ["B"]],
  ["D", ["E"]],
  ["E", ["D"]],
  ["F", []]
]);

console.log(findConnectedComponents(graph));
