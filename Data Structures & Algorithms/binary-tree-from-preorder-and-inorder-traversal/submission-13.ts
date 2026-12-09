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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder: number[], inorder: number[]): TreeNode {
        const indices = new Map<number, number>();
        for (let i = 0; i < inorder.length; i++) {
            indices.set(inorder[i], i);
        }

        const build = (preStart, preEnd, inStart, inEnd) => {
            if (preStart >= preEnd || inStart >= inEnd) {
                return null;
            }

            const root = new TreeNode(preorder[preStart]);
            const index = indices.get(preorder[preStart]);
            const leftSize = index - inStart;

            root.left = build(preStart + 1, preStart + 1 + leftSize, inStart, index);
            root.right = build(preStart + 1 + leftSize, preEnd, index + 1, inEnd);

            return root;
        }

        return build(0, preorder.length, 0, inorder.length);
    }
}
