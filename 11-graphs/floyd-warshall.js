
/*
Problem 326: Floyd-Warshall Algorithm

Given a weighted directed graph represented by
an adjacency matrix, find the shortest distances
between every pair of vertices.

You are given:
- V: Number of vertices
- matrix: Adjacency matrix

If there is no direct edge between two vertices,
the value is -1.

Return the updated matrix containing the shortest
distances between all pairs of vertices.

Example 1:

Input:
matrix = [
    [0, 5, -1, 10],
    [-1, 0, 3, -1],
    [-1, -1, 0, 1],
    [-1, -1, -1, 0]
]

Output:
[
    [0, 5, 8, 9],
    [-1, 0, 3, 4],
    [-1, -1, 0, 1],
    [-1, -1, -1, 0]
]

Approach: Floyd-Warshall Algorithm
*/

function floydWarshall(matrix) {
    const V = matrix.length;

    // Convert -1 values to Infinity
    const distance = matrix.map(row =>
        row.map(value =>
            value === -1 ? Infinity : value
        )
    );

    // Calculate shortest paths
    for (let k = 0; k < V; k++) {
        for (let i = 0; i < V; i++) {
            for (let j = 0; j < V; j++) {

                if (
                    distance[i][k] !== Infinity &&
                    distance[k][j] !== Infinity
                ) {
                    distance[i][j] = Math.min(
                        distance[i][j],
                        distance[i][k] + distance[k][j]
                    );
                }
            }
        }
    }

    // Convert Infinity back to -1
    return distance.map(row =>
        row.map(value =>
            value === Infinity ? -1 : value
        )
    );
}

/*
Time Complexity: O(V^3)
Space Complexity: O(V^2)

V = Number of vertices
*/
