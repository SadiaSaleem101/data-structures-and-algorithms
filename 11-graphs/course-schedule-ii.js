
/*
Problem 313: Course Schedule II

There are numCourses courses labeled from 0 to
numCourses - 1.

You are given an array prerequisites where
prerequisites[i] = [a, b] means you must take
course b before course a.

Return the ordering of courses you should take
to finish all courses.

If it is impossible to finish all courses,
return an empty array.

Example 1:

Input:
numCourses = 2
prerequisites = [[1,0]]

Output:
[0,1]

Example 2:

Input:
numCourses = 4
prerequisites = [[1,0],[2,0],[3,1],[3,2]]

Output:
[0,2,1,3]

Example 3:

Input:
numCourses = 1
prerequisites = []

Output:
[0]

Approach: DFS + Topological Sorting
*/

function findOrder(numCourses, prerequisites) {
    const graph = Array.from(
        { length: numCourses },
        () => []
    );

    for (const [course, prerequisite] of prerequisites) {
        graph[prerequisite].push(course);
    }

    const visited = new Array(numCourses).fill(0);
    const result = [];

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

        // Add after processing all neighbors
        result.push(course);

        return true;
    }

    for (let i = 0; i < numCourses; i++) {
        if (!dfs(i)) {
            return [];
        }
    }

    return result.reverse();
}

/*
Time Complexity: O(V + E)
Space Complexity: O(V + E)

V = Number of courses
E = Number of prerequisites
*/
