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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root: TreeNode | null): string {
        const result = [];
        const preorder = (node: TreeNode | null): void => {
            if (!node) {
                result.push("#");
                return;
            }
            
            result.push(node.val.toString());
            preorder(node.left);
            preorder(node.right);
            return;
        }
        preorder(root);
        return result.join(",");
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data: string): TreeNode {
        const vals = data.split(',');
        const i = { value: 0 };
        const preorder = (values: string[], j: { value: number }): TreeNode | null => {
            if (values[j.value] === '#') {
                j.value++;
                return null;
            }
            const node = new TreeNode(parseInt(vals[i.value]));
            j.value++;
            node.left = preorder(vals, j);
            node.right = preorder(vals, j);
            return node;
        }
        return preorder(vals, i);
    }
}
