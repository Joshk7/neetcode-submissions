class TrieNode {
    children: (TrieNode | null)[];
    endOfWord: boolean;

    constructor() {
        this.children = new Array(26).fill(null);
        this.endOfWord = false;
    }
}

class PrefixTree {
    private root: TrieNode;

    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {
        let node = this.root;
        for (const letter of word) {
            const i = letter.charCodeAt(0) - 97;
            if (node.children[i] === null) {
                node.children[i] = new TrieNode();
            }
            node = node.children[i];
        }
        node.endOfWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        let node = this.root;
        for (const letter of word) {
            const i = letter.charCodeAt(0) - 97;
            if (node.children[i] === null) {
                return false;
            }
            node = node.children[i]!;
        }
        return node.endOfWord;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix: string): boolean {
        let node = this.root;
        for (const letter of prefix) {
            let i = letter.charCodeAt(0) - 97;
            if (node.children[i] === null) {
                return false;
            }
            node = node.children[i];
        }
        return true;
    }
}
