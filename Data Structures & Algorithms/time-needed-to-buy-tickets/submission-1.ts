class Solution {
    /**
     * @param {number[]} tickets
     * @param {number} k
     * @return {number}
     */
    timeRequiredToBuy(tickets: number[], k: number): number {
        let t = 0;

        const queue = new Queue(
            tickets.map((count, i) => [count, i])
        );

        while (!queue.isEmpty()) {
            t++;
            const [count, i] = queue.dequeue();
            if (count - 1 > 0) {
                queue.enqueue([count - 1, i]);
            } else if (i === k) {
                return t;
            }
        }

        return 0;
    }
}
