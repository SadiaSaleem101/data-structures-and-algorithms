
/*
Problem 312: Course Schedule

There are numCourses courses labeled from 0 to
numCourses - 1.

You are given an array prerequisites where
prerequisites[i] = [a, b] means you must take
course b before course a.

Return true if you can finish all courses.
Otherwise, return false.

Example 1:

Input:
numCourses = 2
prerequisites = [[1,0]]

Output: true

Explanation:
Take course 0 first, then course 1.

Example 2:

Input:
numCourses = 2
prerequisites = [[1,0],[0,1]]

Output: false

Explanation:
There is a cycle between the two courses.

Approach: DFS + Cycle Detection
*/

function canFinish(numCourses, prerequisites) {
    const graph = Array.from(
        { length: numCourses },
        () => []
    );

    // Build adjacency list
    for (const [course, prerequisite] of prerequisites) {
        graph[prerequisite].push(course);
    }

    // 0 = Unvisited
    // 1 = Visiting
    // 2 = Visited
    const visited = new Array(numCourses).fill(0);

    function dfs(course) {
        // Cycle detected
        if (visited[course] === 1) {
            return false;
        }

        // Already processed
        if (visited[course] === 2) {
            return true;
        }

        visited[course] = 1;

        for (const neighbor of graph[course]) {
            if (!dfs(neighbor)) {
                return false;
            }
        }

        visited[course] = 2;

        return true;
    }

    for (let i = 0; i < numCourses; i++) {
        if (!dfs(i)) {
            return false;
        }
    }

    return true;
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)

V = Number of courses
E = Number of prerequisites
*/
