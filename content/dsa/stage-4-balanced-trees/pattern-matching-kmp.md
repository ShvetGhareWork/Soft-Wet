---
title: Pattern Matching & Knuth-Morris-Pratt (KMP)
summary: Exact string matching in O(m + n) time without text backtracking using the KMP failure function.
section: Stage 4: Devil's Palm — Balanced Search Trees & Tries
order: 12
lecture: Lec 17 • IITD Naveen Garg
complexity: Preprocessing: O(m), Searching: O(n), Total: O(m + n) time & space
---

## Key points
- **Goal**: Find all occurrences of pattern `P` (length `m`) inside text `T` (length `n`).
- **No Text Backtracking**: Brute force takes `O(mn)` because it rewinds the text pointer after every mismatch. KMP **never moves the text pointer backward**.
- **Failure Function `lps[i]`**: For each prefix `P[0..i]`, stores the length of the **longest proper prefix** that is also a **suffix** of `P[0..i]`.
- **Smart Shift**: On a mismatch after matching `j` characters, jump pattern pointer `j` back to `lps[j - 1]` instead of `0`, reusing the characters you already know match `T`.
- **Linear Time**: `O(m)` to build `lps` + `O(n)` (`≤ 2n` comparisons) to scan `T` = `O(m + n)` total.

## Details



![Pattern Matching & Knuth-Morris-Pratt (KMP) Diagram](/diagrams/dsa/pattern-matching-kmp.svg)
### The KMP Idea & Failure Function
Suppose you matched `j` characters of `P` against `T`, and then `P[j] ≠ T[i]`. Because you already matched `P[0 .. j - 1]`, you know the last `j` characters of `T` before `i` are identical to `P[0 .. j - 1]`.

Instead of starting over from `P[0]`, ask: *what is the longest prefix of `P` that matches the suffix of what we just matched?* That value is `lps[j - 1]` (called `h(j)` in 1-indexed notation).

Example (`P = "abaababaabaab"`, length `13`, 1-indexed `h(i)`):

| Index `i` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `10` | `11` | `12` | `13` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `P[i]` | `a` | `b` | `a` | `a` | `b` | `a` | `b` | `a` | `a` | `b` | `a` | `a` | `b` |
| `h(i)` | `0` | `0` | `1` | `1` | `2` | `3` | `2` | `3` | `4` | `5` | `6` | `4` | `5` |

### Why It Never Misses a Match
If there were a valid match starting strictly between the old position and the shifted position `j - lps[j - 1]`, then a **longer** prefix of `P` would have to match a suffix of `P[0 .. j - 1]` — contradicting that `lps[j - 1]` is already the *longest* such prefix-suffix.

### Why Search Takes `≤ 2n` Comparisons (`O(n)`)
Every character comparison does one of two things:
1. **Match**: Advances text pointer `i` forward by `1` (can happen at most `n` times).
2. **Mismatch**: Falls back `j = lps[j - 1]`, which shifts `P` right by at least `1` (can happen at most `n` times total).

So KMP makes at most `2n` character comparisons during search.

### Building `lps` & Searching in `O(m + n)`
We build `lps` in `O(m)` time using the exact same two-pointer trick—matching `P` against itself starting at index `1`:
1. Keep `j = lps[i - 1]`.
2. While `j > 0` and `P[j] != P[i]`, fall back `j = lps[j - 1]`.
3. If `P[j] == P[i]`, increment `j++`; set `lps[i] = j`.

```java
static int[] computeFailure(String pattern) {
    int m = pattern.length();
    int[] lps = new int[m]; // lps[i] = longest proper prefix-suffix of pattern[0..i]
    int j = 0;
    for (int i = 1; i < m; i++) {
        while (j > 0 && pattern.charAt(j) != pattern.charAt(i)) {
            j = lps[j - 1];
        }
        if (pattern.charAt(j) == pattern.charAt(i)) {
            j++;
        }
        lps[i] = j;
    }
    return lps;
}

static java.util.List<Integer> kmpSearch(String text, String pattern) {
    java.util.List<Integer> matches = new java.util.ArrayList<>();
    int n = text.length();
    int m = pattern.length();
    if (m == 0 || m > n) {
        return matches;
    }
    int[] lps = computeFailure(pattern);
    int j = 0;
    for (int i = 0; i < n; i++) {
        while (j > 0 && pattern.charAt(j) != text.charAt(i)) {
            j = lps[j - 1];
        }
        if (pattern.charAt(j) == text.charAt(i)) {
            j++;
        }
        if (j == m) {
            matches.add(i - m + 1);
            j = lps[j - 1]; // keep going to find overlapping matches
        }
    }
    return matches;
}
```

| Algorithm | Preprocessing Time | Search Time | Space |
| :--- | :--- | :--- | :--- |
| Naive Brute Force | `O(1)` | `O(mn)` | `O(m + n)` |
| **KMP** | `O(m)` | `O(n)` (`≤ 2n` comparisons) | `O(m + n)` |

## Interview trap
A classic KMP bug is resetting `j = 0` after finding a full match (`j == m`). You must set `j = lps[j - 1]` instead; otherwise you will miss **overlapping** matches like finding `"aba"` twice in `"ababa"`.
