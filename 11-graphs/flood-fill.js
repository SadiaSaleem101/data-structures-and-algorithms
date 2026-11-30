
/*
Problem 310: Flood Fill

You are given an m x n image represented by a 2D array
of integers.

You are also given:
- sr: Starting row
- sc: Starting column
- color: New color

Change the starting pixel and all connected pixels
having the same original color to the new color.

Return the modified image.

Example 1:

Input:
image = [
    [1,1,1],
    [1,1,0],
    [1,0,1]
]

sr = 1
sc = 1
color = 2

Output:
[
    [2,2,2],
    [2,2,0],
    [2,0,1]
]

Approach: DFS
*/

function floodFill(image, sr, sc, color) {
    const originalColor = image[sr][sc];

    // If both colors are the same
    if (originalColor === color) {
        return image;
    }

    const rows = image.length;
    const cols = image[0].length;

    function dfs(r, c) {
        // Check boundaries and original color
        if (
            r < 0 ||
            c < 0 ||
            r >= rows ||
            c >= cols ||
            image[r][c] !== originalColor
        ) {
            return;
        }

        // Change the pixel color
        image[r][c] = color;

        // Explore four directions
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }

    dfs(sr, sc);

    return image;
}

/*
Time Complexity: O(m * n)
Space Complexity: O(m * n) worst case
*/
