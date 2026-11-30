
/*
Problem 322: Minimum Spanning Tree (Prim's Algorithm)

Given a connected, undirected, weighted graph,
find the Minimum Spanning Tree (MST).

A Minimum Spanning Tree:
1. Connects all vertices.
2. Contains no cycles.
3. Has the minimum possible total edge weight.

You are given:
- n: Number of vertices
- edges: Array of [u, v, weight]

Return the minimum total weight of the MST.

Example 1:

Input:
n = 4
edges = [
    [0,1,10],
    [0,2,6],
    [0,3,5],
    [1,3,15],
    [2,3,4]
]

Output: 19

Approach: Prim's Algorithm
*/

function minimumSpanningTree(n, edges) {
    const graph = Array.from(
        { length: n },
        () => []
    );

    // Build adjacency list
    for (const [u, v, weight] of edges) {
        graph[u].push([v, weight]);
        graph[v].push([u, weight]);
    }

    const visited = new Array(n).fill(false);
    const minHeap = [[0, 0]];

    let totalWeight = 0;
    let edgesUsed = 0;

    // Simple minimum-priority selection
    while (minHeap.length > 0) {
        let minIndex = 0;

        for (let i = 1; i < minHeap.length; i++) {
            if (minHeap[i][0] < minHeap[minIndex][0]) {
                minIndex = i;
            }
        }

        const [weight, node] = minHeap.splice(minIndex, 1)[0];

        if (visited[node]) {
            continue;
        }

        visited[node] = true;
        totalWeight += weight;
        edgesUsed++;

        for (const [neighbor, edgeWeight] of graph[node]) {
            if (!visited[neighbor]) {
                minHeap.push([edgeWeight, neighbor]);
            }
        }
    }

    return edgesUsed === n ? totalWeight : -1;
}

/*
Time Complexity: O(E * (V + E)) with this simple
array-based priority selection.

Space Complexity: O(V + E)

V = Number of vertices
E = Number of edges
*/
