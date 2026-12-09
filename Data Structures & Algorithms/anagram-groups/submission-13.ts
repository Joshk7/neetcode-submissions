class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const anagrams = new Map<string, string[]>();
        for (const str of strs) {
            const key = str.split("").sort().join("");
            if (!anagrams.has(key)) {
                anagrams.set(key, []);
            }
            anagrams.get(key).push(str);
        }

        const answer = [];
        for (const value of anagrams.values()) {
            answer.push(value);
        }

        return answer;
    }
}
