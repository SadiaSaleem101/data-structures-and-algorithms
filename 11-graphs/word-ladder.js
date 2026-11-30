
/*
Problem 318: Word Ladder

A transformation sequence from beginWord to endWord
using a dictionary wordList is a sequence of words
where:

1. Only one letter can be changed at a time.
2. Every transformed word must exist in wordList.

Given beginWord, endWord, and wordList,
return the number of words in the shortest
transformation sequence.

Return 0 if no such sequence exists.

Example 1:

Input:
beginWord = "hit"
endWord = "cog"
wordList = [
    "hot","dot","dog","lot","log","cog"
]

Output: 5

Explanation:
hit -> hot -> dot -> dog -> cog

Example 2:

Input:
beginWord = "hit"
endWord = "cog"
wordList = [
    "hot","dot","dog","lot","log"
]

Output: 0

Approach: BFS
*/

function ladderLength(beginWord, endWord, wordList) {
    const words = new Set(wordList);

    if (!words.has(endWord)) {
        return 0;
    }

    const queue = [[beginWord, 1]];

    while (queue.length > 0) {
        const [word, steps] = queue.shift();

        if (word === endWord) {
            return steps;
        }

        for (let i = 0; i < word.length; i++) {
            for (let charCode = 97; charCode <= 122; charCode++) {
                const char = String.fromCharCode(charCode);

                if (char === word[i]) {
                    continue;
                }

                const newWord =
                    word.slice(0, i) +
                    char +
                    word.slice(i + 1);

                if (words.has(newWord)) {
                    words.delete(newWord);
                    queue.push([newWord, steps + 1]);
                }
            }
        }
    }

    return 0;
}

/*
Time Complexity: O(N * L * 26 * L)
Space Complexity: O(N * L)

N = Number of words
L = Length of each word
*/
