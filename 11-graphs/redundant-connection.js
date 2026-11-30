
/*
Problem 317: Redundant Connection

You are given a graph that started as a tree with n nodes.
One additional edge was added to the tree.

The added edge connects two different nodes and
creates a cycle.

Return the edge that can be removed to make
the graph a tree again.

If multiple answers exist, return the edge that
appears last in the input.

Example 1:

Input:
edges = [[1,2],[1,3],[2,3]]

Output:
[2,3]

Example 2:

Input:
edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]

Output:
[1,4]

Approach: Union Find (Disjoint Set Union)
*/

function findRedundantConnection(edges) {
    const n = edges.length;

    const parent = Array.from(
        { length: n + 1 },
        (_, i) => i
    );

    const rank = new Array(n + 1).fill(1);

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }

        return parent[x];
    }

    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);

        // Already connected means this edge creates a cycle
        if (rootX === rootY) {
            return false;
        }

        // Union by rank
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

    for (const edge of edges) {
        const [u, v] = edge;

        if (!union(u, v)) {
            return edge;
        }
    }

    return [];
}

/*
Time Complexity: O(n * α(n))
Space Complexity: O(n)

α(n) = Inverse Ackermann function
*/
