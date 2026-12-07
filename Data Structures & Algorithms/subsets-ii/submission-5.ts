class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums: number[]): number[][] {
        const result: number[][] = [];
        nums.sort((a, b) => a - b);
        console.log(nums);
        this.backtrack(0, [], nums, result);
        return result;
    }

    backtrack(i: number, cur: number[], nums: number[], res: number[][]) {
        if (i === nums.length) {
            res.push([...cur]);
            return;
        }

        // take
        this.backtrack(i + 1, [...cur, nums[i]], nums, res);
        
        // remove duplicates
        while (i + 1 < nums.length && nums[i + 1] === nums[i]) {
            i++;
        }

        // skip
        this.backtrack(i + 1, cur, nums, res);

        return;
    }
}
