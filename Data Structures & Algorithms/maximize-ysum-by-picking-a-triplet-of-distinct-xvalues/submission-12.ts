class Solution {
    /**
     * @param {number[]} x
     * @param {number[]} y
     * @return {number}
     */
    maxSumDistinctTriplet(x: number[], y: number[]): number {
        const pairs = [];
        for (let i = 0; i < x.length; i++) {
            pairs.push([x[i], y[i]]);
        }
        pairs.sort((a, b) => b[1] - a[1]);
        const xVals = new Set<number>();
        let answer = 0;
        let i = 0;
        while (xVals.size < 3 && i < pairs.length) {
            if (xVals.has(pairs[i][0])) {
                i++;
                continue;
            }
            xVals.add(pairs[i][0]);
            answer += pairs[i][1];
            i++;
        }

        if (xVals.size < 3) {
            return -1;
        }
        console.log(xVals, pairs);

        return answer;
    }
}
