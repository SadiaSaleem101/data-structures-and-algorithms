
/*
Problem 321: Minimum Spanning Tree (Kruskal's Algorithm)

Given a connected, undirected, weighted graph,
find the Minimum Spanning Tree (MST).

A Minimum Spanning Tree is a subset of edges that:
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

Explanation:
Choose edges:
[2,3,4], [0,3,5], [0,1,10]

Total weight = 4 + 5 + 10 = 19.

Approach: Kruskal's Algorithm + Union Find
*/

function minimumSpanningTree(n, edges) {
    // Sort edges by increasing weight
    edges.sort((a, b) => a[2] - b[2]);

    const parent = Array.from(
        { length: n },
        (_, i) => i
    );

    const rank = new Array(n).fill(0);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }

        return parent[x];
    }

    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);

        if (rootX === rootY) {
            return false;
        }

        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }

        return true;
    }

    let totalWeight = 0;
    let edgesUsed = 0;

    for (const [u, v, weight] of edges) {
        if (union(u, v)) {
            totalWeight += weight;
            edgesUsed++;

            if (edgesUsed === n - 1) {
                break;
            }
        }
    }

    // Check whether all vertices are connected
    return edgesUsed === n - 1 ? totalWeight : -1;
}

/*
Time Complexity: O(E log E)
Space Complexity: O(V)

V = Number of vertices
E = Number of edges
*/
