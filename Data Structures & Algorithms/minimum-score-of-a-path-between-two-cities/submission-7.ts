class DSU {
    private parent: number[];
    private size: number[];

    constructor(n: number) {
        this.parent = Array.from({ length: n + 1 }, (_, i) => i);
        this.size = new Array(n + 1).fill(1);
    }

    find(node: number): number {
        if (this.parent[node] !== node) {
            this.parent[node] = this.find(this.parent[node]);
        }

        return this.parent[node];
    }

    union(u: number, v: number): boolean {
        const pu = this.find(u),
              pv = this.find(v);
        
        if (pu === pv) return false;

        if (this.size[pu] >= this.size[pv]) {
            this.size[pu] += this.size[pv];
            this.parent[pv] = pu;
        } else {
            this.size[pv] += this.size[pu];
            this.parent[pu] = pv;
        }

        return true;
    }
}


class Solution {
    /**
     * @param {number} n
     * @param {number[][]} roads
     * @returns {number}
     */
    minScore(n: number, roads: number[][]): number {
        const dsu = new DSU(n);
        for (const [a, b] of roads) {
            dsu.union(a, b);
        }

        let res = Infinity;
        const root = dsu.find(1);
        for (const [a, _, distance] of roads) {
            if (dsu.find(a) === root) {
                res = Math.min(res, distance);
            }
        }

        return res;
    }
}
