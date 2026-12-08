class Solution {
    /**
     * @param {number} n
     * @param {number[][]} roads
     * @return {number}
     */
    minScore(n: number, roads: number[][]): number {
        const adj: number[][][] = Array.from({ length: n + 1 }, () => []);
        for (const [src, dst, dist] of roads) {
            adj[src].push([dst, dist]);
            adj[dst].push([src, dist]);
        }

        let res = Infinity;
        const visit: boolean[] = new Array(n + 1).fill(false);

        const stack = [];
        stack.push(1);
        visit[1] = true;

        while (stack.length > 0) {
            const node = stack.pop();
            for (const [neighbor, distance] of adj[node]) {
                res = Math.min(res, distance);
                if (visit[neighbor]) continue;
                visit[neighbor] = true;
                stack.push(neighbor);
            }
        }

        return res;
    }
}