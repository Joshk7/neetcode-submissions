class Solution {
    /**
     * @param {number[]} colors
     * @param {number} k
     * @return {number}
     */
    numberOfAlternatingGroups(colors: number[], k: number): number {
        const n = colors.length;
        let run = 0,
            answer = 0;

        for (let i = 0; i < n + k - 1; i++) {
            run = i > 0 && colors[i % n] !== colors[(i - 1) % n] ? run + 1 : 1;

            if (i >= k - 1 && run >= k) answer++;
        }
        return answer;
    }
}
