class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack = [];
        const parenthesis: { [key: string]: string } = {
            '}': '{',
            ')': '(',
            ']': '['
        };

        for (let c of s) {
            if (c in parenthesis) {
                if (stack.length > 0 && stack[stack.length - 1] === parenthesis[c]) {
                    stack.pop();
                } else {
                    return false;
                }
            } else {
                stack.push(c);
            }
        }

        return stack.length === 0;
    }
}
