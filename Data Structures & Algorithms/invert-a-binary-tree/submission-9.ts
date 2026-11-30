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
     * @return {TreeNode}
     */
    invertTree(root: TreeNode | null): TreeNode {
        if (!root) {
            return null;
        }

        const queue = new Queue();
        queue.enqueue(root);
        while (!queue.isEmpty()) {
            const node = queue.dequeue();
            if (node) {
                [node.left, node.right] = [node.right, node.left];
            }

            if (node.left) {
                queue.enqueue(node.left);
            }

            if (node.right) {
                queue.enqueue(node.right);
            }
        }
        return root;
    }
}
