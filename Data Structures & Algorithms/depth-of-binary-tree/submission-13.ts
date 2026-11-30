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

        const queue = new Queue();
        queue.enqueue(root);
        let depth: number = 0;
        while (!queue.isEmpty()) {
            const size = queue.size();
            for (let i = 0; i < size; i++) {
                const node = queue.dequeue();

                if (node.left) {
                    queue.enqueue(node.left);
                }

                if (node.right) {
                    queue.enqueue(node.right);
                }
            }

            depth++;
        }

        return depth;
    }
}
