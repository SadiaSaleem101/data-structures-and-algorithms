
/*
Problem 314: Pacific Atlantic Water Flow

You are given an m x n rectangular island represented
by a height matrix.

The Pacific Ocean touches the left and top edges.
The Atlantic Ocean touches the right and bottom edges.

Water can flow from one cell to another neighboring
cell if the neighboring cell's height is less than
or equal to the current cell's height.

Return a list of grid coordinates where water can
flow to both the Pacific and Atlantic oceans.

Example 1:

Input:
heights = [
    [1,2,2,3,5],
    [3,2,3,4,4],
    [2,4,5,3,1],
    [6,7,1,4,5],
    [5,1,1,2,4]
]

Output:
[
    [0,4],[1,3],[1,4],[2,2],
    [3,0],[3,1],[4,0]
]

Approach: DFS from both oceans
*/

function pacificAtlantic(heights) {
    const rows = heights.length;
    const cols = heights[0].length;

    const pacific = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );

    const atlantic = Array.from(
        { length: rows },
        () => Array(cols).fill(false)
    );

    const directions = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
    ];

    function dfs(r, c, visited) {
        visited[r][c] = true;

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (
                nr < 0 ||
                nc < 0 ||
                nr >= rows ||
                nc >= cols ||
                visited[nr][nc] ||
                heights[nr][nc] < heights[r][c]
            ) {
                continue;
            }

            dfs(nr, nc, visited);
        }
    }

    // Pacific Ocean: top and left edges
    for (let r = 0; r < rows; r++) {
        dfs(r, 0, pacific);
    }

    for (let c = 0; c < cols; c++) {
        dfs(0, c, pacific);
    }

    // Atlantic Ocean: bottom and right edges
    for (let r = 0; r < rows; r++) {
        dfs(r, cols - 1, atlantic);
    }

    for (let c = 0; c < cols; c++) {
        dfs(rows - 1, c, atlantic);
    }

    const result = [];

    // Find cells reachable from both oceans
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }

    return result;
}

/*
Time Complexity: O(m * n)
Space Complexity: O(m * n)

m = Number of rows
n = Number of columns
*/
