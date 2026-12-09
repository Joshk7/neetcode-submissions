class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const letters = new Map<string, number>();

        for (const c of s) {
            letters.set(c, (letters.get(c) ?? 0) + 1);
        }

        for (const c of t) {
            if (!letters.has(c)) return false;
            letters.set(c, letters.get(c) - 1);
            if (letters.get(c) < 0) return false;
        }

        for (const count of letters.values()) {
            if (count !== 0) return false;
        }

        return true;
    }
}
