
/*
Problem 319: Network Delay Time

You are given a network of n nodes labeled from
1 to n.

You are also given a list of travel times:
times[i] = [u, v, w]

This means a signal takes w time to travel
from node u to node v.

A signal is sent from a starting node k.

Return the minimum time required for all nodes
to receive the signal.

If it is impossible for all nodes to receive
the signal, return -1.

Example 1:

Input:
times = [
    [2,1,1],
    [2,3,1],
    [3,4,1]
]
n = 4
k = 2

Output: 2

Example 2:

Input:
times = [[1,2,1]]
n = 2
k = 1

Output: 1

Example 3:

Input:
times = [[1,2,1]]
n = 2
k = 2

Output: -1

Approach: Dijkstra's Algorithm
*/

function networkDelayTime(times, n, k) {
    const graph = Array.from(
        { length: n + 1 },
        () => []
    );

    // Build adjacency list
    for (const [u, v, w] of times) {
        graph[u].push([v, w]);
    }

    const distances = new Array(n + 1).fill(Infinity);
    distances[k] = 0;

    const visited = new Set();

    while (visited.size < n) {
        let currentNode = -1;
        let minDistance = Infinity;

        // Find unvisited node with minimum distance
        for (let i = 1; i <= n; i++) {
            if (
                !visited.has(i) &&
                distances[i] < minDistance
            ) {
                minDistance = distances[i];
                currentNode = i;
            }
        }

        // Some nodes are unreachable
        if (currentNode === -1) {
            return -1;
        }

        visited.add(currentNode);

        // Update neighboring nodes
        for (const [neighbor, weight] of graph[currentNode]) {
            const newDistance =
                distances[currentNode] + weight;

            if (newDistance < distances[neighbor]) {
                distances[neighbor] = newDistance;
            }
        }
    }

    return Math.max(...distances.slice(1));
}

/*
Time Complexity: O(V² + E)
Space Complexity: O(V + E)

V = Number of nodes
E = Number of edges
*/
