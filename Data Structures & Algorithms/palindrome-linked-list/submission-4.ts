/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */
class Solution {
    /**
     * @param {ListNode} head
     * @return {boolean}
     */
    isPalindrome(head: ListNode | null): boolean {
        const dummy: ListNode = new ListNode(-1, head);
        let fast = dummy;
        let slow = dummy;
        while (fast && fast.next) {
            fast = fast.next.next;
            slow = slow.next;
        }

        console.log(slow);
        let prev = null;
        while (slow) {
            let tmp = slow.next;
            slow.next = prev;
            prev = slow;
            slow = tmp;
        }

        let left = head;
        let right = prev;
        while (left && right) {
            if (left.val != right.val) {
                return false;
            }

            left = left.next;
            right = right.next;
        }

        return true;
    }
}
