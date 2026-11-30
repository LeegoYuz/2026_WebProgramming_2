// 검색 엔진 알고리즘, 트라이 자료구조 기반 부분 문자열 검색

class TrieNode {
    constructor() {
        this.children = {};
        this.words = [];
    }
}

class Trie {
    constructor(maxSuggestions = 1000) {
        this.root = new TrieNode();
        this.maxSuggestions = maxSuggestions;
    }

    insert(word) {
        if (typeof word !== "string" || word.length === 0) return;

        for (let i = 0; i < word.length; i++) {
            let node = this.root;
            const suffix = word.substring(i);

            for (const char of suffix) {
                if (!node.children[char]) {
                    node.children[char] = new TrieNode();
                }

                node = node.children[char];

                // 동일 제목 중복 저장 방지하는 코드
                if (!node.words.includes(word) &&
                    node.words.length < this.maxSuggestions) {
                    node.words.push(word);
                }
            }
        }
    }

    insertMany(performances) {
        performances.forEach(performance => {
            this.insert(performance.title);
        });
    }

    search(query) {
        if (!query) return [];

        let node = this.root;

        for (const char of query) {
            if (!node.children[char]) {
                return [];
            }

            node = node.children[char];
        }

        return node.words;
    }
}

window.Trie = Trie;