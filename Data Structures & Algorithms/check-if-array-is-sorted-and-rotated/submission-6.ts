class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    check(nums: number[]): boolean {
        const n = nums.length;
        let decreases = (nums[n - 1] > nums[0]) ? 1 : 0;
        for (let i = 1; i < n; i++) {
            if (nums[i - 1] > nums[i]) {
                decreases++;
            }

            if (decreases > 1) {
                return false;
            }
        }

        return true;
    }
}
