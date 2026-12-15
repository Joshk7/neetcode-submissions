class Solution {
    /**
     * @param {string} s
     * @param {string} p
     * @param {number[]} removable
     * @return {number}
     */
    maximumRemovals(s: string, p: string, removable: number[]): number {
        let l = 0,
            r = removable.length;
        let n = s.length,
            m = p.length;
        
        const isSubseq = (tmpS: string[]): boolean => {
            let i1 = 0,
                i2 = 0;
            while (i1 < n && i2 < m) {
                if (tmpS[i1] === p[i2]) {
                    i2++;
                }
                i1++;
            }
            return i2 === m;
        };

        while (l < r) {
            let mid = Math.floor(l + (r - l) / 2);
            let tmpS = s.split('');

            for (let i = 0; i <= mid; i++) {
                tmpS[removable[i]] = '#';
            }

            if (isSubseq(tmpS)) {
                l = mid + 1;
            } else {
                r = mid;
            }
        }

        return l;
    }
}
