
/*
Problem: Bipartite Graph

Given an undirected graph with V vertices and edges,
check whether the graph is bipartite.

Example 1:
Input:
V = 4
edges = [[0, 1], [1, 2], [2, 3], [3, 0]]

Output: true

Example 2:
Input:
V = 3
edges = [[0, 1], [1, 2], [2, 0]]

Output: false

Approach:
1. Build an adjacency list.
2. Use BFS to color each vertex with 0 or 1.
3. Adjacent vertices must have different colors.
4. If two adjacent vertices have the same color,
   the graph is not bipartite.
5. Check every component, including disconnected ones.
*/

function isBipartite(V, edges) {
    const adj = Array.from(
        { length: V },
        () => []
    );

    for (const [u, v] of edges) {
        adj[u].push(v);
        adj[v].push(u);
    }

    const color = Array(V).fill(-1);

    for (let start = 0; start < V; start++) {
        if (color[start] !== -1) continue;

        const queue = [start];
        let head = 0;

        color[start] = 0;

        while (head < queue.length) {
            const node = queue[head++];

            for (const neighbor of adj[node]) {
                if (color[neighbor] === -1) {
                    color[neighbor] = 1 - color[node];
                    queue.push(neighbor);
                } else if (color[neighbor] === color[node]) {
                    return false;
                }
            }
        }
    }

    return true;
}

// Example 1
console.log(
    isBipartite(4, [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0]
    ])
); // true

// Example 2
console.log(
    isBipartite(3, [
        [0, 1],
        [1, 2],
        [2, 0]
    ])
); // false

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)
*/
