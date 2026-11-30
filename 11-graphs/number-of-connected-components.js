
/*
Problem 316: Number of Connected Components in an Undirected Graph

You are given n nodes labeled from 0 to n - 1
and an array of undirected edges.

Return the number of connected components
in the graph.

Example 1:

Input:
n = 5
edges = [
    [0,1],
    [1,2],
    [3,4]
]

Output: 2

Example 2:

Input:
n = 5
edges = [
    [0,1],
    [1,2],
    [2,3],
    [3,4]
]

Output: 1

Approach: DFS
*/

function countComponents(n, edges) {
    const graph = Array.from(
        { length: n },
        () => []
    );

    // Build adjacency list
    for (const [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    const visited = new Set();
    let count = 0;

    function dfs(node) {
        visited.add(node);

        for (const neighbor of graph[node]) {
            if (!visited.has(neighbor)) {
                dfs(neighbor);
            }
        }
    }

    // Visit every unvisited component
    for (let i = 0; i < n; i++) {
        if (!visited.has(i)) {
            count++;
            dfs(i);
        }
    }

    return count;
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)

V = Number of vertices
E = Number of edges
*/
