class Solution {
    /**
     * @param {number[]} tickets
     * @param {number} k
     * @return {number}
     */
    timeRequiredToBuy(tickets: number[], k: number): number {
        const n = tickets.length;
        let idx = 0;
        let time = 0;
        while (true) {
            time++;
            tickets[idx]--;
            if (tickets[idx] === 0) {
                if (idx === k) {
                    return time;
                }
            }

            idx = (idx + 1) % n;
            while (tickets[idx] === 0) {
                idx = (idx + 1) % n;
            }
        }
    }
}
