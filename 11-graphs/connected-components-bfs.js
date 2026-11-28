
function countConnectedComponents(graph) {
  const visited = new Set();
  let count = 0;

  for (const vertex of graph.keys()) {
    if (visited.has(vertex)) {
      continue;
    }

    count++;

    const queue = [vertex];
    visited.add(vertex);

    let front = 0;

    while (front < queue.length) {
      const current = queue[front++];

      for (const neighbor of graph.get(current) || []) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
  }

  return count;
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

console.log(countConnectedComponents(graph));
// Output: 3
