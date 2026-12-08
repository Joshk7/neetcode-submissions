class Solution {
    sortedArrayToBST(nums: number[]): TreeNode | null {
        const helper = (l: number, r: number): TreeNode | null => {
            if (l > r) {
                return null;
            }

            const m = Math.floor((l + r) / 2);
            const root = new TreeNode(nums[m]);
            root.left = helper(l, m - 1);
            root.right = helper(m + 1, r);
            return root;
        }

        return helper(0, nums.length - 1);
    }
}
