class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    shortestBridge(grid: number[][]): number {
        const N = grid.length;
        const direct: number[][] = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0],
        ];

        const visited: boolean[][] = Array.from({ length: N }, 
            () => Array.from({ length: N }, () => false)
        );

        const isValid = (r, c): boolean => {
            return 0 <= r && r < N && 0 <= c && c < N ;
        }

        const q = new Queue();
        const dfs = (r: number, c: number): void => {
            if (
                !isValid(r, c) ||
                grid[r][c] === 0 ||
                visited[r][c]
            ) {
                return;
            }

            visited[r][c] = true;
            q.push([r, c]);

            for (const [dr, dc] of direct) {
                dfs(r + dr, c + dc);
            }
        };

        const bfs = (): number => {
            let res = 0;
            while (!q.isEmpty()) {
                for (let i = q.size(); i > 0; i--) {
                    const [r, c]: number[] = q.pop();
                    for (const [dr, dc] of direct) {
                        const curR = r + dr;
                        const curC = c + dc;

                        if (!isValid(curR, curC) ||
                            visited[curR][curC]
                        ) {
                            continue;
                        }

                        if (grid[curR][curC] === 1) {
                            return res;
                        }

                        q.push([curR, curC]);
                        visited[curR][curC] = true;
                    }
                }

                res++;
            }
            return -1;
        }

        for (let r = 0; r < N; r++) {
            for (let c = 0; c < N; c++) {
                if (grid[r][c] === 1) {
                    dfs(r, c);
                    return bfs();
                }
            }
        }

        return -1;
    }
}
