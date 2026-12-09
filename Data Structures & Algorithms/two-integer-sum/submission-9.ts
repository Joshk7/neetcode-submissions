class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numToIndex = new Map<number, number>();
        for (let i = 0; i < nums.length; i++) {
            if (numToIndex.has(target - nums[i])) {
                return [numToIndex.get(target - nums[i]), i];
            }
            numToIndex.set(nums[i], i);
        }
        return [];
    }
}
