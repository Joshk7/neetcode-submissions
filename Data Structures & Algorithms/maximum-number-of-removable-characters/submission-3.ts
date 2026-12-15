class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @param {number[]} removable
     * @return {number}
     */
    maximumRemovals(s: string, p: string, removable: number[]): number {
        let left = 0,
            right = removable.length - 1;
        
        while (left <= right) {
            let mid = left + Math.floor((right - left) / 2);
            let removed = new Set<number>(removable.slice(0, mid + 1));
            if (this.isSubsequence(s, p, removed)) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        return left;
    }

    isSubsequence(s: string, p: string, removed: Set<number>): boolean {
        let ps = 0,
            pp = 0;
        while (ps < s.length && pp < p.length) {
            if (removed.has(ps) || s.charAt(ps) !== p.charAt(pp)) {
                ps++;
                continue;
            }
            pp++;
            ps++;
        }

        return pp === p.length;
    }
}
