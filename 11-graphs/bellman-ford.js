
/*
Problem 325: Bellman-Ford Algorithm

Given a weighted directed graph with V vertices
and E edges, find the shortest distance from a
source vertex to every other vertex.

Unlike Dijkstra's algorithm, Bellman-Ford can
handle negative edge weights.

You are given:
- V: Number of vertices
- edges: Array of [u, v, weight]
- src: Starting vertex

Return an array containing the shortest distances.

If a negative weight cycle is reachable from the
source, return [-1].

Example 1:

Input:
V = 5
edges = [
    [0,1,2],
    [0,2,4],
    [1,2,-2],
    [1,3,7],
    [2,4,3],
    [3,4,1]
]
src = 0

Output:
[0,2,0,9,3]

Example 2:

Input:
V = 3
edges = [
    [0,1,1],
    [1,2,-1],
    [2,0,-1]
]
src = 0

Output:
[-1]

Approach: Bellman-Ford Algorithm
*/

function bellmanFord(V, edges, src) {
    const distance = new Array(V).fill(Infinity);

    distance[src] = 0;

    // Relax all edges V - 1 times
    for (let i = 0; i < V - 1; i++) {
        let updated = false;

        for (const [u, v, weight] of edges) {
            if (distance[u] === Infinity) {
                continue;
            }

            const newDistance = distance[u] + weight;

            if (newDistance < distance[v]) {
                distance[v] = newDistance;
                updated = true;
            }
        }

        // Stop early if no distance was updated
        if (!updated) {
            break;
        }
    }

    // Check for negative weight cycle
    for (const [u, v, weight] of edges) {
        if (
            distance[u] !== Infinity &&
            distance[u] + weight < distance[v]
        ) {
            return [-1];
        }
    }

    return distance.map(d =>
        d === Infinity ? -1 : d
    );
}

/*
Time Complexity: O(V * E)
Space Complexity: O(V)

V = Number of vertices
E = Number of edges
*/
