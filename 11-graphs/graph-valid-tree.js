
/*
Problem 315: Graph Valid Tree

You are given n nodes labeled from 0 to n - 1
and a list of undirected edges.

Return true if the edges make up a valid tree.

A valid tree must satisfy:
1. It must be connected.
2. It must not contain any cycles.

Example 1:

Input:
n = 5
edges = [
    [0,1],
    [0,2],
    [0,3],
    [1,4]
]

Output: true

Example 2:

Input:
n = 5
edges = [
    [0,1],
    [1,2],
    [2,3],
    [1,3],
    [1,4]
]

Output: false

Approach: DFS + Cycle Detection
*/

function validTree(n, edges) {
    // A tree with n nodes must have n - 1 edges
    if (edges.length !== n - 1) {
        return false;
    }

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

    function dfs(node, parent) {
        visited.add(node);

        for (const neighbor of graph[node]) {
            if (neighbor === parent) {
                continue;
            }

            if (visited.has(neighbor)) {
                return false;
            }

            if (!dfs(neighbor, node)) {
                return false;
            }
        }

        return true;
    }

    // Check for cycles
    if (!dfs(0, -1)) {
        return false;
    }

    // Check connectivity
    return visited.size === n;
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)

V = Number of vertices
E = Number of edges
*/
