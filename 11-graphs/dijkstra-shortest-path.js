
/*
Problem 324: Dijkstra's Shortest Path Algorithm

Given a weighted graph with V vertices and E edges,
find the shortest distance from a source vertex
to every other vertex.

You are given:
- V: Number of vertices
- edges: Array of [u, v, weight]
- src: Starting vertex

The graph is undirected and all edge weights
are non-negative.

Return an array containing the shortest distance
from the source to every vertex.

Example 1:

Input:
V = 5
edges = [
    [0,1,2],
    [0,2,4],
    [1,2,1],
    [1,3,7],
    [2,4,3],
    [3,4,1]
]
src = 0

Output:
[0,2,3,7,6]

Approach: Dijkstra's Algorithm
*/

function dijkstra(V, edges, src) {
    const graph = Array.from(
        { length: V },
        () => []
    );

    // Build adjacency list
    for (const [u, v, weight] of edges) {
        graph[u].push([v, weight]);
        graph[v].push([u, weight]);
    }

    const distance = new Array(V).fill(Infinity);
    const visited = new Array(V).fill(false);

    distance[src] = 0;

    for (let i = 0; i < V; i++) {
        let current = -1;
        let minDistance = Infinity;

        // Find unvisited vertex with minimum distance
        for (let j = 0; j < V; j++) {
            if (
                !visited[j] &&
                distance[j] < minDistance
            ) {
                minDistance = distance[j];
                current = j;
            }
        }

        // No more reachable vertices
        if (current === -1) {
            break;
        }

        visited[current] = true;

        // Relax neighboring edges
        for (const [neighbor, weight] of graph[current]) {
            const newDistance =
                distance[current] + weight;

            if (newDistance < distance[neighbor]) {
                distance[neighbor] = newDistance;
            }
        }
    }

    return distance.map(d =>
        d === Infinity ? -1 : d
    );
}

/*
Time Complexity: O(V² + E)
Space Complexity: O(V + E)

V = Number of vertices
E = Number of edges

Note: This implementation uses linear minimum-distance
selection instead of a priority queue.
*/
