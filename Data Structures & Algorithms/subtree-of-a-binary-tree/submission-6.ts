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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
        if (!subRoot) {
            return true;
        }

        if (!root) {
            return false;
        }

        if (this.isSameTree(root, subRoot)) {
            return true;
        }

        const left = this.isSubtree(root.left, subRoot);
        const right = this.isSubtree(root.right, subRoot);
        

        return left || right;
    }

    isSameTree(p: TreeNode, q: TreeNode): boolean {
        if (!p && !q) return true;
        if (!p && q) return false;
        if (p && !q) return false;
        if (p.val != q.val) return false;
        const left = this.isSameTree(p.left, q.left);
        const right = this.isSameTree(p.right, q.right);
        return left && right;
    }
}
