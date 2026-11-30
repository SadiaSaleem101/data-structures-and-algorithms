
/*
Problem 311: Clone Graph

Given a reference of a node in a connected
undirected graph.

Return a deep copy (clone) of the graph.

Each node contains:
- val: Integer value.
- neighbors: List of connected nodes.

Example 1:

Input:
adjList = [[2,4],[1,3],[2,4],[1,3]]

Output:
[[2,4],[1,3],[2,4],[1,3]]

Example 2:

Input:
adjList = [[]]

Output:
[[]]

Approach: DFS + Hash Map
*/

// Definition for a graph node:
// function Node(val, neighbors) {
//     this.val = val;
//     this.neighbors = neighbors || [];
// }

function cloneGraph(node) {
    if (node === null) return null;

    const visited = new Map();

    function dfs(current) {
        // Return existing clone if already visited
        if (visited.has(current)) {
            return visited.get(current);
        }

        // Create a new cloned node
        const clone = new Node(current.val);

        // Store original node and its clone
        visited.set(current, clone);

        // Clone all neighbors
        for (const neighbor of current.neighbors) {
            clone.neighbors.push(dfs(neighbor));
        }

        return clone;
    }

    return dfs(node);
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V)

V = Number of vertices
E = Number of edges
*/
