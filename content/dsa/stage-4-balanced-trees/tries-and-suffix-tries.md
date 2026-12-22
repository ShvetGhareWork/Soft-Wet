---
title: Tries, Compressed Tries & Suffix Trees
summary: Text-preprocessing data structures for O(m) word/prefix matching, search engine indexing, IP routing, and O(|P| + k) substring queries.
section: Stage 4: Devil's Palm — Balanced Search Trees & Tries
order: 13
lecture: Lec 18 • IITD Naveen Garg
complexity: Trie query: O(dm); Suffix Tree: O(n) space, O(|P| + k) search
---

## Key points
- **Preprocess Text, Not Pattern**: KMP preprocesses the pattern `P`; Tries and Suffix Trees preprocess a large fixed text `T` so queries run in `O(|P|)` time.
- **Standard Trie**: Tree of characters storing strings of total length `W` in `O(W)` space; `find`, `insert`, and `remove` take `O(dm)` time (`d` = alphabet size, `m` = word length).
- **Compressed Trie**: Merges chains of single-child nodes into one edge labeled by `(stringIndex, start, end)`. Has at most `L - 1` internal nodes (`O(s)` nodes total for `s` strings).
- **Real-World Uses**: Search engine word dictionaries (trie in RAM + URL lists on disk) and IP routers (binary `{0, 1}` trie for longest-prefix matching).
- **Suffix Tree**: A compressed trie of all suffixes of `T + '$'` using `O(n)` space; builds in `O(n)` time (Ukkonen) and finds all `k` occurrences of `P` in `O(|P| + k)` time.

## Details



![Tries, Compressed Tries & Suffix Trees Diagram](/diagrams/dsa/tries-and-suffix-tries.svg)
### Standard Tries
A **Standard Trie** stores a set of strings `S` in an ordered tree:
- Each node (except the root) holds one character.
- Children are ordered alphabetically, and root-to-leaf paths spell the strings in `S`.
- Space is `O(W)` where `W` is the total length of all strings; word and prefix queries take `O(dm)` time (`O(m)` when alphabet size `d` is constant).

### Compressed Tries
Standard tries waste nodes on long unbranched chains (like `"b-e-a-r-d"`). A **Compressed Trie** collapses every chain of degree-1 internal nodes into a single edge:
- Every internal node now has **at least 2 children**.
- Any tree with `L` leaves where every internal node has `≥ 2` children has at most `L - 1` internal nodes, so total nodes = `O(s)` (`s = |S|`), independent of string lengths.
- Each edge stores an `O(1)` slice `(i, start, end)` pointing into the original string array.

### Real-World Applications
1. **Web Search Engines**: Keep the vocabulary in a compressed trie in RAM; each leaf points to a disk-based **occurrence list** of URLs. Multi-word queries (`Java AND coffee`) intersect these lists.
2. **Internet IP Routers**: Match 32-bit IPv4 addresses by walking a binary trie (`{0, 1}`) down as far as possible (**longest-prefix matching**).

### Suffix Trees (Suffix Tries)
Every substring of text `T` is a **prefix of some suffix** of `T`. A **Suffix Tree** is a compressed trie of all `n` suffixes of `T`:
- Edges store `(start, end)` index slices into `T` (`O(1)` space per edge).
- Every internal node has `≥ 2` children, and no two outgoing edges from the same node start with the same character.

#### Why Append `'$'`?
If one suffix is a prefix of another (e.g., `"xa"` is a prefix of `"xabxa"`), `"xa"` ends inside an internal node instead of a leaf. Appending a unique sentinel `'$'` (not in the alphabet) guarantees no suffix is a prefix of another, so **every suffix ends at its own unique leaf** (`n + 1` leaves total).

#### Build & Search
- **Naive build**: Insert suffixes `T[i..n-1] + '$'` one by one, splitting edges mid-way on mismatch → `O(n²)` time.
- **Fast build**: Ukkonen's / McCreight's / Weiner's algorithms build it in `O(n)` time.
- **Substring search**: Walk `P` from the root. If you fall off, `P` is not in `T`. If `P` finishes at node/edge `v`, every leaf below `v` is an occurrence of `P` → `O(|P| + k)` time to report all `k` matches.

| Structure | Space | Build Time | Query Time |
| :--- | :--- | :--- | :--- |
| Standard Trie | `O(W)` | `O(dW)` | `O(dm)` |
| Compressed Trie | `O(s)` nodes | `O(dW)` | `O(dm)` |
| **Suffix Tree** | `O(n)` | `O(n²)` naive / `O(n)` Ukkonen | `O(|P| + k)` |

## Interview trap
A suffix tree without a unique end-marker `'$'` fails whenever one suffix is a prefix of another (like `"xa"` inside `"xabxa"`), because that suffix stops at an internal node instead of a leaf. Always append `'$'` so all `n + 1` suffixes map 1-to-1 to leaves.
