class Solution {
    sortedArrayToBST(nums: number[]): TreeNode | null {
        if (nums.length === 0) {
            return null;
        }

        const root = new TreeNode(0);
        const stack: [TreeNode, number, number][] = [[root, 0, nums.length - 1]];

        while (stack.length) {
            const [node, l, r] = stack.pop()!;
            const m = Math.floor((l + r) / 2);
            node.val = nums[m];

            if (l <= m - 1) {
                node.left = new TreeNode(0);
                stack.push([node.left, l, m - 1]);
            }

            if (m + 1 <= r) {
                node.right = new TreeNode(0);
                stack.push([node.right, m + 1, r]);
            }
        }

        return root;
    }
}
