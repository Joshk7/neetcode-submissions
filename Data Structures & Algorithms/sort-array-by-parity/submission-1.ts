class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArrayByParity(nums: number[]): number[] {
        nums.sort((a) => {
            return a % 2 === 0 ? -1 : 1;
        });

        return nums;
    }
}
