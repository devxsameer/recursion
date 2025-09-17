# 🔁 Recursion Assignments — The Odin Project

- Solutions to the **Recursion Project** from [The Odin Project](https://www.theodinproject.com/lessons/javascript-recursion).
- Covers two classic problems: **Fibonacci** and **Merge Sort** — implemented with recursion (and iteration, where required).

---

## 📂 Assignments

### 1. Fibonacci Sequence

- Implemented two versions:
  - **Iterative** solution
  - **Recursive** solution
- Returns an array of Fibonacci numbers up to `n`.

**Example:**

```js
fibonacciRecursive(5); // [0, 1, 1, 2, 3]
fibonacciIterative(8); // [0, 1, 1, 2, 3, 5, 8, 13]
```

### 2. Merge Sort

- Recursive divide-and-conquer sorting algorithm.
- Splits arrays into halves, sorts each half, and merges them back.

**Example:**

```js
mergeSort([5, 2, 9, 1, 5, 6]);
// [1, 2, 5, 5, 6, 9]
```

## 🛠️ Tech Stack

- Language: JavaScript (ES6+)
- Environment: Node.js
- No external libraries used

## 🚀 Getting Started

1. Clone the repo:

   ```js
   git clone https://github.com/devxsameer/recursion.git
   cd recursion
   ```

1. Run the code with Node:

   ```js
   node fibonacci/fibs.js
   node fibonacci/fibsRec.js
   node merge-sort/mergeSort.js
   ```

1. (Optional) Add your own test cases inside the files.

## 🚀 What I Learned

- How recursive functions break down problems into smaller, solvable steps.
- The importance of base cases to prevent infinite recursion.
- Difference between recursive and iterative solutions for Fibonacci.
- Understanding and implementing the merge sort algorithm.

## 📝 License

This project is part of The Odin Project
curriculum.
Feel free to use it for learning and practice.

` ✨ Made with curiosity and recursion magic by devxsameer ✨`
