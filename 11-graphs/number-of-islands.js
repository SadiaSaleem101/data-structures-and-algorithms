
/*
Problem 309: Number of Islands

Given an m x n 2D binary grid consisting of:
'1' = Land
'0' = Water

An island is surrounded by water and formed by
connecting adjacent lands horizontally or vertically.

Return the number of islands.

Example 1:
Input:
grid = [
    ["1","1","1","1","0"],
    ["1","1","0","1","0"],
    ["1","1","0","0","0"],
    ["0","0","0","0","0"]
]

Output: 1

Example 2:
Input:
grid = [
    ["1","1","0","0","0"],
    ["1","1","0","0","0"],
    ["0","0","1","0","0"],
    ["0","0","0","1","1"]
]

Output: 3

Approach: DFS
*/

function numIslands(grid) {
    if (!grid || grid.length === 0) return 0;

    const rows = grid.length;
    const cols = grid[0].length;

    let count = 0;

    function dfs(r, c) {
        if (
            r < 0 ||
            c < 0 ||
            r >= rows ||
            c >= cols ||
            grid[r][c] === "0"
        ) {
            return;
        }

        // Mark land as visited
        grid[r][c] = "0";

        // Explore four directions
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === "1") {
                count++;
                dfs(r, c);
            }
        }
    }

    return count;
}

/*
Time Complexity: O(m * n)
Space Complexity: O(m * n) worst case
*/
