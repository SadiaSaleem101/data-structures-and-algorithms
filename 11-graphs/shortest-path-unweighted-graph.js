
/*
Problem 323: Shortest Path in an Unweighted Graph

Given an undirected, unweighted graph with n vertices
and a list of edges, find the shortest distance
from a source vertex to every other vertex.

You are given:
- n: Number of vertices
- edges: Array of [u, v]
- src: Starting vertex

Return an array containing the shortest distance
from the source to every vertex.

If a vertex is unreachable, return -1 for that vertex.

Example 1:

Input:
n = 5
edges = [
    [0,1],
    [0,2],
    [1,3],
    [2,3],
    [3,4]
]
src = 0

Output:
[0,1,1,2,3]

Approach: BFS
*/

function shortestPath(n, edges, src) {
    const graph = Array.from(
        { length: n },
        () => []
    );

    // Build adjacency list
    for (const [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    const distance = new Array(n).fill(-1);
    const queue = [src];

    distance[src] = 0;

    let front = 0;

    while (front < queue.length) {
        const node = queue[front++];

        for (const neighbor of graph[node]) {
            if (distance[neighbor] === -1) {
                distance[neighbor] = distance[node] + 1;
                queue.push(neighbor);
            }
        }
    }

    return distance;
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)

V = Number of vertices
E = Number of edges
*/
