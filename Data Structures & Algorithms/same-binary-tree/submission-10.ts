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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
        const queue = new Queue();
        queue.enqueue([p, q]);
        while (!queue.isEmpty()) {
            const [np, nq] = queue.dequeue();

            if (!np && !nq) continue;
            if (!np || !nq) return false;
            if (np.val !== nq.val) return false;

            queue.enqueue([np.left, nq.left]);
            queue.enqueue([np.right, nq.right]);
        }

        return true;
    }
}
