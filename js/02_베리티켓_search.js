// 검색 엔진 알고리즘, 트라이 자료구조 기반 부분 문자열 검색

class TrieNode {
    constructor() {
        this.children = {};
        this.words = [];
    }
}

class Trie {
    constructor(maxSuggestions = 20) {
        this.root = new TrieNode();
        this.maxSuggestions = maxSuggestions;
    }

    insert(word) {
        let node = this.root;

        for (const char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }

            node = node.children[char];

            if (node.words.length < this.maxSuggestions) {
                node.words.push(word);
            }
        }
    }

    insertMany(words) {
        words.forEach(word => this.insert(word));
    }

    search(prefix) {
        let node = this.root;

        for (const char of prefix) {
            if (!node.children[char]) {
                return [];
            }

            node = node.children[char];
        }

        return node.words;
    }
}

window.Trie = Trie;