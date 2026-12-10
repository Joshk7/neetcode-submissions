class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums: number[], k: number): boolean {
        const indices = new Map<number, number>();
        return nums.some((num, i) => {
            const prevIndex = indices.get(num);
            const found = prevIndex !== undefined && i - prevIndex <= k;
            indices.set(num, i);
            return found;
        });
    }
}
