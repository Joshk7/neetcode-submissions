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
        let i = 0;
        let res = -1;

        const inorder = (node) => {
            if (!node) return;

            const left = inorder(node.left);
            i++;
            if (i === k) {
                res = node.val;
                return;
            }
            const right = inorder(node.right);
        }
        inorder(root);
        return res;
    }
}
