class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums: number[], target: number): number[][] {
        const answer = [];
        const backtrack = (i: number, current: number[], target: number): void => {
            if (target < 0) {
                return;
            }

            if (i === nums.length) {
                if (target === 0) {
                    answer.push([...current]);
                }
                return;
            }

            current.push(nums[i]);
            backtrack(i, current, target - nums[i]);
            current.pop();
            backtrack(i + 1, current, target);
            return;
        }

        backtrack(0, [], target);
        return answer;
    }
}
