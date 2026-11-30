/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root: TreeNode | null): number {
        if (!root) {
            return 0;
        }

        const stack = [];
        let maxDepth = 0;
        stack.push([root, 0]);
        while (stack.length !== 0) {
            const [node, depth] = stack.pop();
            maxDepth = Math.max(maxDepth, depth);
            if (node.left) {
                stack.push([node.left, depth + 1]);
            }

            if (node.right) {
                stack.push([node.right, depth + 1]);
            }
        }

        return maxDepth + 1;
    }
}
