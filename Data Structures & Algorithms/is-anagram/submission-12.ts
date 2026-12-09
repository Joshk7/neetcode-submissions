class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const letters = {};
        for (const c of s) {
            letters[c] = (letters[c] || 0) + 1;
        }

        for (const c of t) {
            if (!(c in letters)) {
                return false;
            }

            letters[c] = letters[c] - 1;
            if (letters[c] < 0) {
                return false;
            }
        }

        for (const letter in letters) {
            if (letters[letter] !== 0) {
                return false;
            }
        }

        return true;
    }
}
