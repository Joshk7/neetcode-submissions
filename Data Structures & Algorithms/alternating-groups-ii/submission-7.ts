class Solution {
    /**
     * @param {number[]} colors
     * @param {number} k
     * @return {number}
     */
    numberOfAlternatingGroups(colors: number[], k: number): number {
        const n = colors.length;

        let answer = 0,
            left = 0;
        
        for (let right = 0; right < n + k - 1; right++) {
            if (right > 0 && colors[(right - 1) % n] === colors[right % n]) {
                left = right;
            }

            if (right - left + 1 >= k) {
                answer++;
            }
        }

        return answer;
    }
}
