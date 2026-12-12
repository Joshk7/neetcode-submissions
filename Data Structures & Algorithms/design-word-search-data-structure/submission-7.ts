class TrieNode {
    children: { [key: string]: TrieNode };
    ending: boolean;

    constructor() {
        this.children = {};
        this.ending = false;
    }
}

class Trie {
    root: TrieNode;

    constructor() {
        this.root = new TrieNode();
    }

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

    search(start: TrieNode, word: string): boolean {
        const n = word.length;
        let node = start;
        for (let i = 0; i < n; i++) {
            const letter = word[i];
            if (letter === ".") {
                for (const key in node.children) {
                    if (this.search(node.children[key], word.slice(i + 1, n))) {
                        return true;
                    }
                }
                return false;
            }

            if (!(letter in node.children)) {
                return false;
            }
            node = node.children[letter];
        }
        return node.ending;
    }
}

class WordDictionary {
    trie: Trie;

    constructor() {
        this.trie = new Trie();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word: string): void {
        this.trie.insert(word);
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word: string): boolean {
        return this.trie.search(this.trie.root, word);
    }
}
