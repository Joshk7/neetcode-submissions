class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    sortArrayByParity(nums: number[]): number[] {
        const even = [],
              odd = [];
            
        for (const num of nums) {
            if (num % 2 === 0) {
                even.push(num);
            } else {
                odd.push(num);
            }
        }

        for (const num of odd) {
            even.push(num);
        }
        
        return even;
    }
}
