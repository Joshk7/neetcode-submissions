class TrieNode {
    children: { [key: string]: TrieNode };
    ending: boolean;

    constructor() {
        this.children = {};
        this.ending = false;
    }
}

class PrefixTree {
    private root: TrieNode;

    constructor() {
        this.root = new TrieNode;
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word: string): void {
        let node = this.root;
        for (const letter of word) {
            if (!(letter in node.children)) {
                node.children[letter] = new TrieNode();
            }
            node = node.children[letter];
        }
        node.ending = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        let node = this.root;
        for (const letter of word) {
            if (!(letter in node.children)) {
                return false;
            }
            node = node.children[letter];
        }
        return node.ending;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix: string): boolean {
        let node = this.root;
        for (const letter of prefix) {
            if (!(letter in node.children)) {
                return false;
            }
            node = node.children[letter];
        }
        return true;
    }
}
