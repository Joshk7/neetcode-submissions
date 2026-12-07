/**
 * // Definition for a Node.
 * function Node(val) {
 *    this.val = val;
 *    this.left = null;
 *    this.right = null;
 *    this.parent = null;
 * }
 */
class Solution {
    /**
     * @param {Node} p
     * @param {Node} q
     * @return {Node}
     */
    lowestCommonAncestor(p: Node | null, q: Node | null): Node {
        const seen = new Set<Node>();
        let np = p;
        let nq = q;
        while (np || nq) {
            if (np) {
                if (seen.has(np)) {
                    return np;
                }
                seen.add(np);
                np = np.parent;
            }

            if (nq) {
                if (seen.has(nq)) {
                    return nq;
                }
                seen.add(nq);
                nq = nq.parent;
            }
        }
        
        return null;
    }
}
