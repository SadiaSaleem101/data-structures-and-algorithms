
/*
Problem 327: Detect Cycle in a Directed Graph

Given a directed graph with V vertices and E edges,
determine whether the graph contains a cycle.

You are given:
- V: Number of vertices
- edges: Array of directed edges [u, v]

Return true if the graph contains a cycle.
Otherwise, return false.

Example 1:

Input:
V = 4
edges = [
    [0,1],
    [1,2],
    [2,3]
]

Output: false

Example 2:

Input:
V = 4
edges = [
    [0,1],
    [1,2],
    [2,0],
    [2,3]
]

Output: true

Approach: DFS + Recursion Stack
*/

function isCyclic(V, edges) {
    const graph = Array.from(
        { length: V },
        () => []
    );

    // Build adjacency list
    for (const [u, v] of edges) {
        graph[u].push(v);
    }

    const visited = new Array(V).fill(false);
    const pathVisited = new Array(V).fill(false);

    function dfs(node) {
        visited[node] = true;
        pathVisited[node] = true;

        for (const neighbor of graph[node]) {
            if (!visited[neighbor]) {
                if (dfs(neighbor)) {
                    return true;
                }
            } else if (pathVisited[neighbor]) {
                return true;
            }
        }

        pathVisited[node] = false;

        return false;
    }

    // Check every component
    for (let i = 0; i < V; i++) {
        if (!visited[i]) {
            if (dfs(i)) {
                return true;
            }
        }
    }

    return false;
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)

V = Number of vertices
E = Number of edges
*/
