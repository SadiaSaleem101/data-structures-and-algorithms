
/*
Problem 320: Cheapest Flights Within K Stops

There are n cities connected by flights.

You are given an array flights where:
flights[i] = [from, to, price]

You are also given:
- src: Starting city
- dst: Destination city
- k: Maximum number of stops

Return the cheapest price from src to dst
with at most k stops.

If no such route exists, return -1.

Example 1:

Input:
n = 4
flights = [
    [0,1,100],
    [1,2,100],
    [2,0,100],
    [1,3,600],
    [2,3,200]
]
src = 0
dst = 3
k = 1

Output: 700

Explanation:
0 -> 1 -> 3 costs 100 + 600 = 700.

Example 2:

Input:
n = 3
flights = [
    [0,1,100],
    [1,2,100],
    [0,2,500]
]
src = 0
dst = 2
k = 1

Output: 200

Example 3:

Input:
n = 3
flights = [
    [0,1,100],
    [1,2,100]
]
src = 0
dst = 2
k = 0

Output: -1

Approach: Bellman-Ford Algorithm
*/

function findCheapestPrice(n, flights, src, dst, k) {
    let prices = new Array(n).fill(Infinity);

    prices[src] = 0;

    // Relax edges for at most k + 1 flights
    for (let i = 0; i <= k; i++) {
        const tempPrices = [...prices];

        for (const [from, to, price] of flights) {
            if (prices[from] === Infinity) {
                continue;
            }

            const newPrice = prices[from] + price;

            if (newPrice < tempPrices[to]) {
                tempPrices[to] = newPrice;
            }
        }

        prices = tempPrices;
    }

    return prices[dst] === Infinity ? -1 : prices[dst];
}

/*
Time Complexity: O((K + 1) * E)
Space Complexity: O(V)

V = Number of cities
E = Number of flights
K = Maximum number of stops
*/
