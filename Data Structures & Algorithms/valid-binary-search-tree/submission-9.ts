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
     * @return {boolean}
     */
    isValidBST(root: TreeNode | null): boolean {
        return this.isValid(root, -Infinity, Infinity);
    }

    isValid(node, minimum, maximum) {
        if (!node) {
            return true;
        }

        if (node.val <= minimum || maximum <= node.val) {
            return false;
        }

        const left = this.isValid(node.left, minimum, node.val);
        const right = this.isValid(node.right, node.val, maximum);
        return left && right;
    }
}
