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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root: TreeNode | null, k: number): number {
        const nodes = [];

        const inorder = (node) => {
            if (!node) return;

            const left = inorder(node.left);
            nodes.push(node.val);
            const right = inorder(node.right);
        }

        inorder(root);
        return nodes[k - 1];
    }
}
