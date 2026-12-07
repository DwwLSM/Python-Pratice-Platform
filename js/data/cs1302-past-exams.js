// Real CS1302 Past Mock Exam Questions (23A & 24A from user's Google Drive)
// plus 12 newly generated CS1302 CodeRunner practice questions (25A Practice Set).
// Each question uses structured `examples` and `tests` so the runner displays
// CS1302's signature Test | Expected | Got table and sample solution toggle.

export const CS1302_PAST_EXAM_QUESTIONS = [
  // =========================================================
  // MOCK EXAM 23A (12 Questions · 100 Marks)
  // =========================================================
  {
    id: "m23a_q1",
    topic: 2,
    topicLabel: "Mock Exam 23A · Arithmetic",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Manning's Equation (velocity)",
    promptHtml: `<p>The Manning's equation is <code>v = (1.4859 / n) · r<sup>2/3</sup> · s<sup>1/2</sup></code>, which calculates the cross-sectional average velocity <code>v</code> from the Gauckler–Manning coefficient <code>n</code>, hydraulic radius <code>r</code>, and stream slope <code>s</code>.</p>
<p>Write a function <code>velocity(n, r, s)</code> that takes real numbers <code>n</code>, <code>r</code>, and <code>s</code> and returns <code>v</code>.</p>`,
    examples: [
      {
        test: `print(f"{velocity(0.010, 1, 0.25):.2f}")\nprint(f"{velocity(0.015, 1, 0.25):.2f}")`,
        expected: "74.30\n49.53"
      }
    ],
    starterCode: `def velocity(n, r, s):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(f"{velocity(0.010, 1, 0.25):.2f}")\nprint(f"{velocity(0.015, 1, 0.25):.2f}")`,
        expected: "74.30\n49.53"
      },
      {
        code: `print(f"{velocity(0.012, 0.2, 0.3):.2f}")\nprint(f"{velocity(0.012, 0.4, 0.3):.2f}")`,
        expected: "23.19\n36.82"
      }
    ],
    sampleSolution: `def velocity(n, r, s):
    return 1.4859 / n * r ** (2 / 3) * s ** 0.5`,
    explanation: "Apply operator precedence carefully: `r ** (2 / 3)` requires parentheses around `2 / 3`."
  },
  {
    id: "m23a_q2",
    topic: 4,
    topicLabel: "Mock Exam 23A · Functions & Math",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Laplace Distribution (laplace_distribution)",
    promptHtml: `<p>The Laplace distribution with location parameter <code>mu</code> and scale parameter <code>b</code> is <code>f(x | mu, b) = (1 / (2b)) * exp(-|x - mu| / b)</code>.</p>
<p>Write a Python function <code>laplace_distribution(x, mu=0, b=1)</code> that returns the value of <code>f(x | mu, b)</code>, with optional default values <code>mu=0</code> and <code>b=1</code>.</p>`,
    examples: [
      {
        test: `print("{:.8f}".format(laplace_distribution(0)))\nprint("{:.8f}".format(laplace_distribution(0, 1, 5)))\nprint("{:.8f}".format(laplace_distribution(5, -1, 2)))`,
        expected: "0.50000000\n0.08187308\n0.01244677"
      }
    ],
    starterCode: `from math import exp

def laplace_distribution(x, mu=0, b=1):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print("{:.8f}".format(laplace_distribution(0)))\nprint("{:.8f}".format(laplace_distribution(0, 1, 5)))\nprint("{:.8f}".format(laplace_distribution(5, -1, 2)))`,
        expected: "0.50000000\n0.08187308\n0.01244677"
      },
      {
        code: `print("{:.8f}".format(laplace_distribution(0, 1)))\nprint("{:.8f}".format(laplace_distribution(-1, 3, 5)))\nprint("{:.8f}".format(laplace_distribution(3, -5, 10)))`,
        expected: "0.18393972\n0.04493290\n0.02246645"
      }
    ],
    sampleSolution: `from math import exp

def laplace_distribution(x, mu=0, b=1):
    return exp(-abs(x - mu) / b) / (2 * b)`,
    explanation: "Use `math.exp`, built-in `abs`, and default parameters `mu=0, b=1`."
  },
  {
    id: "m23a_q3",
    topic: 3,
    topicLabel: "Mock Exam 23A · Binary & Loops",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Count 1s in Binary (count_ones)",
    promptHtml: `<p>Write a function <code>count_ones(n)</code> that takes a non-negative decimal integer <code>n</code>, converts it to its binary representation, and returns the count of <code>1</code>'s in that binary representation.</p>`,
    examples: [
      {
        test: `print(count_ones(3))\nprint(count_ones(8))\nprint(count_ones(15))`,
        expected: "2\n1\n4"
      }
    ],
    starterCode: `def count_ones(n):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(count_ones(3))\nprint(count_ones(8))\nprint(count_ones(15))`,
        expected: "2\n1\n4"
      },
      {
        code: `print(count_ones(88))\nprint(count_ones(100))\nprint(count_ones(200))\nprint(count_ones(0))`,
        expected: "3\n3\n3\n0"
      }
    ],
    sampleSolution: `def count_ones(n):
    cnt = 0
    while n > 0:
        cnt += n % 2
        n //= 2
    return cnt`,
    explanation: "Either repeatedly take `n % 2` and `n //= 2`, or count `'1'` characters in `bin(n)`."
  },
  {
    id: "m23a_q4",
    topic: 6,
    topicLabel: "Mock Exam 23A · *args & Numerical Stability",
    type: "code_runner",
    difficulty: "Exam",
    points: 9,
    penaltyPct: 10,
    title: "Numerically Stable LogSumExp (logsumexp)",
    promptHtml: `<p>Write a function <code>logsumexp(*args)</code> that takes a variable number of positional numeric arguments and computes the numerically stable form:</p>
<pre><code>alpha = max(args)
return alpha + log(sum(exp(x - alpha) for x in args))</code></pre>
<p>This avoids floating-point overflow for large inputs such as <code>logsumexp(10000, 9999)</code>.</p>`,
    examples: [
      {
        test: `print("{:.6f}".format(logsumexp(1, 2)))\nprint("{:.6f}".format(logsumexp(-1, 0, 1)))\nprint("{:.6f}".format(logsumexp(-1, -3, 5, 7)))\nprint("{:.6f}".format(logsumexp(1, 1, 1, 1, 10)))`,
        expected: "2.313262\n1.407606\n7.127263\n10.000494"
      }
    ],
    starterCode: `from math import exp, log

def logsumexp(*args):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print("{:.6f}".format(logsumexp(1, 2)))\nprint("{:.6f}".format(logsumexp(-1, 0, 1)))\nprint("{:.6f}".format(logsumexp(-1, -3, 5, 7)))\nprint("{:.6f}".format(logsumexp(1, 1, 1, 1, 10)))`,
        expected: "2.313262\n1.407606\n7.127263\n10.000494"
      },
      {
        code: `import math\nassert math.isclose(logsumexp(-1, -2), -0.6867383124817771)\nassert math.isclose(logsumexp(2, 3, 4), 4.407605964444381)\nassert math.isclose(logsumexp(-1, 2, 3, 5, 100), 100, rel_tol=1e-9)\nassert math.isclose(logsumexp(10000, 9999), 10000.31326168752)\nprint("OK")`,
        expected: "OK"
      }
    ],
    sampleSolution: `from math import exp, log

def logsumexp(*args):
    alpha = max(args)
    return alpha + log(sum(exp(x - alpha) for x in args))`,
    explanation: "Subtracting `alpha = max(args)` keeps every exponent `<= 0`, preventing `OverflowError` in `math.exp`."
  },
  {
    id: "m23a_q5",
    topic: 7,
    topicLabel: "Mock Exam 23A · Sequences & Tuples",
    type: "code_runner",
    difficulty: "Midterm",
    points: 9,
    penaltyPct: 10,
    title: "Chebyshev Distance (chebyshev_distance)",
    promptHtml: `<p>The Chebyshev distance between two points <code>A = (a0, ..., an-1)</code> and <code>B = (b0, ..., bn-1)</code> is <code>max(|ai - bi|)</code>.</p>
<p>Write a function <code>chebyshev_distance(A, B)</code> returning the distance between tuples <code>A</code> and <code>B</code>.</p>`,
    examples: [
      {
        test: `print(chebyshev_distance((0, 2, 3, 4), (-1, 2, 3, 4)))\nprint(chebyshev_distance((1, 3, 7), (2, 3, 4)))\nprint(chebyshev_distance((-2, -1), (3, 4)))`,
        expected: "1\n3\n5"
      }
    ],
    starterCode: `def chebyshev_distance(A, B):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(chebyshev_distance((0, 2, 3, 4), (-1, 2, 3, 4)))\nprint(chebyshev_distance((1, 3, 7), (2, 3, 4)))\nprint(chebyshev_distance((-2, -1), (3, 4)))`,
        expected: "1\n3\n5"
      },
      {
        code: `import math\nA = (7, 9, 11, 16, 17, 19, 22, 24, 29, 30, 31, 33, 38, 42, 43, 45, 46, -49, -48)\nB = (2, 3, 6, 8, 9, 15, 16, 22, 27, 30, 31, 33, 36, 39, 41, 45, 46, 47, 48)\nassert math.isclose(chebyshev_distance(A, B), 96)\nprint("OK")`,
        expected: "OK"
      }
    ],
    sampleSolution: `def chebyshev_distance(A, B):
    return max(abs(a - b) for a, b in zip(A, B))`,
    explanation: "`zip(A, B)` pairs corresponding coordinates cleanly and `max(...)` computes the largest absolute difference."
  },
  {
    id: "m23a_q6",
    topic: 5,
    topicLabel: "Mock Exam 23A · Strings",
    type: "code_runner",
    difficulty: "Midterm",
    points: 9,
    penaltyPct: 10,
    title: "Length of Last Word (length_of_last_word)",
    promptHtml: `<p>Write a function <code>length_of_last_word(text)</code> that takes a non-empty string <code>text</code> and returns the length of the last word in the string, where words are separated by any whitespace characters (including <code>\\n</code>, <code>\\r</code>, <code>\\t</code>, <code>\\f</code>, and spaces).</p>`,
    examples: [
      {
        test: `print(length_of_last_word("   fly me   to   the moon  "))`,
        expected: "4"
      }
    ],
    starterCode: `def length_of_last_word(text):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(length_of_last_word("   fly me   to   the moon  "))`,
        expected: "4"
      },
      {
        code: `print(length_of_last_word("luffy is still joyboy"))\nprint(length_of_last_word("hello\\tworld\\n  "))`,
        expected: "6\n5"
      }
    ],
    sampleSolution: `def length_of_last_word(text):
    return len(text.split()[-1])`,
    explanation: "Calling `text.split()` with no argument splits on arbitrary runs of any whitespace (spaces, tabs, newlines) and ignores leading/trailing whitespace."
  },
  {
    id: "m23a_q7",
    topic: 8,
    topicLabel: "Mock Exam 23A · Sets",
    type: "code_runner",
    difficulty: "Exam",
    points: 9,
    penaltyPct: 10,
    title: "Check Set Lattice (is_lattice)",
    promptHtml: `<p>A collection <code>F</code> of sets is called a <strong>lattice</strong> if it is closed under set union and intersection: for all sets <code>A</code> and <code>B</code> in <code>F</code>, both <code>A | B</code> and <code>A &amp; B</code> are also in <code>F</code>.</p>
<p>Write a function <code>is_lattice(F)</code> that checks if a list <code>F</code> of sets forms a lattice and returns <code>True</code> or <code>False</code>.</p>`,
    examples: [
      {
        test: `print(is_lattice([set(), {1, 2, 3, 4, 5}]))\nprint(is_lattice([{1, 2, 3, 4, 5}]))\nprint(is_lattice([set(), {1}, {1, 2}, {3}]))`,
        expected: "True\nTrue\nFalse"
      }
    ],
    starterCode: `def is_lattice(F):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(is_lattice([set(), {1, 2, 3, 4, 5}]))\nprint(is_lattice([{1, 2, 3, 4, 5}]))\nprint(is_lattice([set(), {1}, {1, 2}, {3}]))`,
        expected: "True\nTrue\nFalse"
      },
      {
        code: `print(is_lattice([set(), {1, 2, 3}, {3, 4, 5}, {1, 3, 4, 5}]))\nprint(is_lattice([set(), {1, 2, 3, 4, 5}, {1, 3, 4}, {2, 5}]))\nprint(is_lattice([set(), {1, 3, 4, 5}, {1, 3, 4}, {2, 5}]))`,
        expected: "False\nTrue\nFalse"
      }
    ],
    sampleSolution: `def is_lattice(F):
    return all((A | B) in F and (A & B) in F for A in F for B in F)`,
    explanation: "Check every pair `(A, B)` in `F`: both union `A | B` and intersection `A & B` must belong to `F`."
  },
  {
    id: "m23a_q8",
    topic: 3,
    topicLabel: "Mock Exam 23A · Conditionals & Geometry",
    type: "code_runner",
    difficulty: "Exam",
    points: 8,
    penaltyPct: 10,
    title: "Convex Combination (is_convex_combination)",
    promptHtml: `<p>A point <code>(x, y)</code> is a convex combination of <code>(x1, y1)</code> and <code>(x2, y2)</code> if there exists <code>0 &lt;= lam &lt;= 1</code> such that <code>x = lam * x1 + (1 - lam) * x2</code> and <code>y = lam * y1 + (1 - lam) * y2</code> (i.e. it lies on the line segment between them, handling vertical/horizontal/coincident cases).</p>
<p>Write <code>is_convex_combination(x1, y1, x2, y2, x, y)</code> returning a <code>bool</code>.</p>`,
    examples: [
      {
        test: `print(is_convex_combination(0, 0, 2, 2, 1, 1))\nprint(is_convex_combination(1, 1, 1, 1, 1, 1))\nprint(is_convex_combination(0, 0, 0, 1, 0, 2))`,
        expected: "True\nTrue\nFalse"
      }
    ],
    starterCode: `from math import isclose

def is_convex_combination(x1, y1, x2, y2, x, y):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(is_convex_combination(0, 0, 2, 2, 1, 1))\nprint(is_convex_combination(1, 1, 1, 1, 1, 1))\nprint(is_convex_combination(0, 0, 0, 1, 0, 2))`,
        expected: "True\nTrue\nFalse"
      },
      {
        code: `print(is_convex_combination(1, 1, 2, 2, 0, 0))\nprint(is_convex_combination(1, 5, 5, 3, 3, 4))\nprint(is_convex_combination(5, 6, 1, 10, 2, 9))\nprint(is_convex_combination(0, 0, 0, 2, 0, 1))`,
        expected: "False\nTrue\nTrue\nTrue"
      }
    ],
    sampleSolution: `from math import isclose

def is_convex_combination(x1, y1, x2, y2, x, y):
    dx, dy = x1 - x2, y1 - y2
    if isclose(dx, 0) and isclose(dy, 0):
        return isclose(x, x1) and isclose(y, y1)
    if isclose(dx, 0):
        lam = (y - y2) / dy
        return isclose(x, x1) and 0 <= lam <= 1
    if isclose(dy, 0):
        lam = (x - x2) / dx
        return isclose(y, y1) and 0 <= lam <= 1
    lx = (x - x2) / dx
    ly = (y - y2) / dy
    return isclose(lx, ly) and 0 <= lx <= 1`,
    explanation: "Handle coincident endpoints (`dx == dy == 0`), vertical segments (`dx == 0`), horizontal segments (`dy == 0`), and general segments safely without division-by-zero."
  },
  {
    id: "m23a_q9",
    topic: 6,
    topicLabel: "Mock Exam 23A · Generators & Recursion",
    type: "code_runner",
    difficulty: "Exam",
    points: 8,
    penaltyPct: 10,
    title: "Moser–de Bruijn Sequence Generator (mdb)",
    promptHtml: `<p>The Moser–de Bruijn sequence is defined by <code>s(0) = 0</code>, <code>s(2k) = 4*s(k)</code>, and <code>s(2k+1) = 4*s(k) + 1</code>, producing <code>0, 1, 4, 5, 16, 17, 20, 21, ...</code>.</p>
<p>Write a generator function <code>mdb(m)</code> that yields one-by-one the first <code>m</code> terms <code>s(0), ..., s(m-1)</code>.</p>`,
    examples: [
      {
        test: `print(*mdb(10))`,
        expected: "0 1 4 5 16 17 20 21 64 65"
      }
    ],
    starterCode: `from functools import lru_cache

def mdb(m):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(*mdb(10))`,
        expected: "0 1 4 5 16 17 20 21 64 65"
      },
      {
        code: `import types\ng = mdb(20)\nassert isinstance(g, types.GeneratorType)\nprint(*g)`,
        expected: "0 1 4 5 16 17 20 21 64 65 68 69 80 81 84 85 256 257 260 261"
      }
    ],
    sampleSolution: `from functools import lru_cache

def mdb(m):
    @lru_cache(maxsize=None)
    def s(n):
        if n == 0:
            return 0
        return 4 * s(n // 2) + (n % 2)
    for i in range(m):
        yield s(i)`,
    explanation: "Use `yield` inside `mdb(m)` so it returns a generator object, and memoize `s(n)` for fast recurrence evaluation."
  },
  {
    id: "m23a_q10",
    topic: 8,
    topicLabel: "Mock Exam 23A · Nested Dictionaries",
    type: "code_runner",
    difficulty: "Exam",
    points: 8,
    penaltyPct: 10,
    title: "2-Gram Word Frequency Dictionary (count_2_grams)",
    promptHtml: `<p>Write a function <code>count_2_grams(text)</code> that counts consecutive word pairs (2-grams) in <code>text</code>, returning a nested dictionary mapping <code>word1 -&gt; {word2: count}</code>. Words are separated by any whitespace characters.</p>`,
    examples: [
      {
        test: `assert count_2_grams("I do what I do best.") == {\n    "I": {"do": 2},\n    "do": {"what": 1, "best.": 1},\n    "what": {"I": 1},\n}\nprint("OK")`,
        expected: "OK"
      }
    ],
    starterCode: `def count_2_grams(text):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `assert count_2_grams("I do what I do best.") == {\n    "I": {"do": 2},\n    "do": {"what": 1, "best.": 1},\n    "what": {"I": 1},\n}\nprint("OK")`,
        expected: "OK"
      },
      {
        code: `assert count_2_grams("I love Python. I love coding. I love AI.") == {\n    'I': {'love': 3},\n    'love': {'Python.': 1, 'coding.': 1, 'AI.': 1},\n    'Python.': {'I': 1},\n    'coding.': {'I': 1}\n}\nassert count_2_grams("This is a test. This is only a test.") == {\n    'This': {'is': 2},\n    'is': {'a': 1, 'only': 1},\n    'a': {'test.': 2},\n    'test.': {'This': 1},\n    'only': {'a': 1}\n}\nprint("OK")`,
        expected: "OK"
      }
    ],
    sampleSolution: `def count_2_grams(text):
    words = text.split()
    res = {}
    for w1, w2 in zip(words, words[1:]):
        inner = res.setdefault(w1, {})
        inner[w2] = inner.get(w2, 0) + 1
    return res`,
    explanation: "`zip(words, words[1:])` pairs every adjacent word `(w1, w2)`, and `res.setdefault(w1, {})` initializes inner dictionaries cleanly."
  },
  {
    id: "m23a_q11",
    topic: 7,
    topicLabel: "Mock Exam 23A · Lists & Equality",
    type: "code_runner",
    difficulty: "Exam",
    points: 8,
    penaltyPct: 10,
    title: "Equal Up To Reordering (equal_upto_reordering)",
    promptHtml: `<p>Write <code>equal_upto_reordering(l1, l2)</code> returning whether lists <code>l1</code> and <code>l2</code> contain the same elements up to reordering. Use <code>==</code> only (do <strong>not</strong> assume items are hashable or comparable with <code>&lt;</code>), and do <strong>not</strong> mutate <code>l1</code> or <code>l2</code>.</p>`,
    examples: [
      {
        test: `print(equal_upto_reordering([{}, [], set(), 0], [0, [], set(), {}]))\nprint(equal_upto_reordering([1, 1], [1]))\nprint(equal_upto_reordering([range(0)], [range(0, 0, 1)]))`,
        expected: "True\nFalse\nTrue"
      }
    ],
    starterCode: `def equal_upto_reordering(l1, l2):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(equal_upto_reordering([{}, [], set(), 0], [0, [], set(), {}]))\nprint(equal_upto_reordering([1, 1], [1]))\nprint(equal_upto_reordering([range(0)], [range(0, 0, 1)]))`,
        expected: "True\nFalse\nTrue"
      },
      {
        code: `a = [[1, 2], 3]\nb = [3, [1, 2]]\nprint(equal_upto_reordering([{1, 2}, 3], [{2, 1}, 3]))\nprint(equal_upto_reordering([[1, 2], 3], [[2, 1], 3]))\nassert a == [[1, 2], 3] and b == [3, [1, 2]]`,
        expected: "True\nFalse"
      }
    ],
    sampleSolution: `def equal_upto_reordering(l1, l2):
    if len(l1) != len(l2):
        return False
    remaining = list(l2)
    for item in l1:
        try:
            remaining.remove(item)
        except ValueError:
            return False
    return True`,
    explanation: "Make a shallow copy `remaining = list(l2)` so inputs aren't mutated, then try removing each item of `l1` using `==` matching."
  },
  {
    id: "m23a_q12",
    topic: 6,
    topicLabel: "Mock Exam 23A · Decorators & Closures",
    type: "code_runner",
    difficulty: "Exam",
    points: 8,
    penaltyPct: 10,
    title: "Count Matching Recursive Calls Decorator (count_calls_with_args)",
    promptHtml: `<p>Define <code>count_calls_with_args(*args, **kwargs)</code> returning a decorator that tracks how many times the decorated function <code>f</code> has been invoked with exact arguments matching <code>(*args, **kwargs)</code> (using <code>==</code>), including recursive calls, and prints the cumulative count <strong>once</strong> when a top-level call finishes.</p>`,
    examples: [
      {
        test: `@count_calls_with_args(1)\ndef f(n):\n    return n * f(n - 1) if n > 0 else 1\n\nassert f(0) == 1\nassert f(1) == 1\nassert f(3) == 6\nassert f(0) == 1`,
        expected: "0\n1\n2\n2"
      }
    ],
    starterCode: `from functools import wraps

def count_calls_with_args(*args, **kwargs):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `@count_calls_with_args(1)\ndef f(n):\n    return n * f(n - 1) if n > 0 else 1\n\nassert f(0) == 1\nassert f(1) == 1\nassert f(3) == 6\nassert f(0) == 1`,
        expected: "0\n1\n2\n2"
      },
      {
        code: `@count_calls_with_args(2)\ndef fib(n):\n    return fib(n - 1) + fib(n - 2) if n > 1 else 1 if n > 0 else 0\n\nfib(3)\nfib(4)\nfib(2)`,
        expected: "1\n3\n4"
      }
    ],
    sampleSolution: `from functools import wraps

def count_calls_with_args(*args, **kwargs):
    def decorator(f):
        cnt, depth = 0, 0
        @wraps(f)
        def wrapper(*_args, **_kwargs):
            nonlocal cnt, depth
            depth += 1
            if _args == args and _kwargs == kwargs:
                cnt += 1
            try:
                return f(*_args, **_kwargs)
            finally:
                depth -= 1
                if depth == 0:
                    print(cnt)
        return wrapper
    return decorator`,
    explanation: "Maintain `depth` and `cnt` via `nonlocal`. Increment `depth` on entry and decrement in `finally`; when `depth == 0`, the top-level call is returning, so print `cnt`."
  },

  // =========================================================
  // MOCK EXAM 24A (12 Questions · 100 Marks)
  // =========================================================
  {
    id: "m24a_q1",
    topic: 2,
    topicLabel: "Mock Exam 24A · Expressions",
    type: "code_runner",
    difficulty: "Foundation",
    points: 10,
    penaltyPct: 10,
    title: "Classifier Accuracy (accuracy)",
    promptHtml: `<p>Write a function <code>accuracy(tp: int, fp: int, tn: int, fn: int) -&gt; float</code> calculating classifier accuracy: <code>(tp + tn) / (tp + tn + fp + fn)</code>.</p>`,
    examples: [
      {
        test: `print(f'{accuracy(10, 2, 8, 1):.5f}')\nprint(f'{accuracy(5, 3, 10, 2):.6f}')\nprint(f'{accuracy(1, 4, 9, 6):.7f}')`,
        expected: "0.85714\n0.750000\n0.5000000"
      }
    ],
    starterCode: `def accuracy(tp: int, fp: int, tn: int, fn: int) -> float:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(f'{accuracy(10, 2, 8, 1):.5f}')\nprint(f'{accuracy(5, 3, 10, 2):.6f}')\nprint(f'{accuracy(1, 4, 9, 6):.7f}')`,
        expected: "0.85714\n0.750000\n0.5000000"
      }
    ],
    sampleSolution: `def accuracy(tp: int, fp: int, tn: int, fn: int) -> float:
    return (tp + tn) / (tp + tn + fp + fn)`,
    explanation: "Parenthesize both numerator and denominator before dividing."
  },
  {
    id: "m24a_q2",
    topic: 2,
    topicLabel: "Mock Exam 24A · Math & Expressions",
    type: "code_runner",
    difficulty: "Foundation",
    points: 10,
    penaltyPct: 10,
    title: "Volume of a Cone (cone_volume)",
    promptHtml: `<p>The volume of a cone is <code>V = (1/3) · π · r<sup>2</sup> · h</code>. Write <code>cone_volume(radius: float, height: float) -&gt; float</code> returning the volume.</p>`,
    examples: [
      {
        test: `print(f'{cone_volume(3, 5):.2f}')\nprint(f'{cone_volume(4, 6):.3f}')`,
        expected: "47.12\n100.531"
      }
    ],
    starterCode: `from math import pi

def cone_volume(radius: float, height: float) -> float:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(f'{cone_volume(3, 5):.2f}')\nprint(f'{cone_volume(4, 6):.3f}')`,
        expected: "47.12\n100.531"
      }
    ],
    sampleSolution: `from math import pi

def cone_volume(radius: float, height: float) -> float:
    return (1 / 3) * pi * (radius ** 2) * height`,
    explanation: "Import `pi` from `math` and compute `(1 / 3) * pi * radius ** 2 * height`."
  },
  {
    id: "m24a_q3",
    topic: 6,
    topicLabel: "Mock Exam 24A · Closures",
    type: "code_runner",
    difficulty: "Midterm",
    points: 10,
    penaltyPct: 10,
    title: "Ellipsoid Membership Closure (ellipsoid)",
    promptHtml: `<p>Write a function <code>ellipsoid(a, b, c)</code> that takes semi-axes lengths and returns a function <code>in_ellipsoid(x, y, z)</code> checking whether <code>(x/a)**2 + (y/b)**2 + (z/c)**2 &lt;= 1</code>.</p>`,
    examples: [
      {
        test: `in_ellipsoid = ellipsoid(1.1, 2.1, 3.1)\nprint(in_ellipsoid(0, 0, 0))\nprint(in_ellipsoid(1, 0, 0))\nprint(in_ellipsoid(0, -2, 0))\nprint(in_ellipsoid(0, 0, 3))\nprint(in_ellipsoid(-1, -2, -3))`,
        expected: "True\nTrue\nTrue\nTrue\nFalse"
      }
    ],
    starterCode: `def ellipsoid(a: float, b: float, c: float):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `in_ellipsoid = ellipsoid(1.1, 2.1, 3.1)\nprint(in_ellipsoid(0, 0, 0))\nprint(in_ellipsoid(1, 0, 0))\nprint(in_ellipsoid(0, -2, 0))\nprint(in_ellipsoid(0, 0, 3))\nprint(in_ellipsoid(-1, -2, -3))`,
        expected: "True\nTrue\nTrue\nTrue\nFalse"
      }
    ],
    sampleSolution: `def ellipsoid(a: float, b: float, c: float):
    def in_ellipsoid(x: float, y: float, z: float) -> bool:
        return (x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2 <= 1
    return in_ellipsoid`,
    explanation: "Define an inner function capturing `a`, `b`, `c` via closure and return it."
  },
  {
    id: "m24a_q4",
    topic: 3,
    topicLabel: "Mock Exam 24A · Conditionals & isclose",
    type: "code_runner",
    difficulty: "Midterm",
    points: 10,
    penaltyPct: 10,
    title: "Point Quadrant with Tolerance (quadrant)",
    promptHtml: `<p>Write <code>quadrant(x: float, y: float) -&gt; int</code> returning <code>0</code> if <code>x</code> or <code>y</code> is within absolute tolerance <code>1e-9</code> of <code>0</code>, and otherwise returning quadrant <code>1</code> (+,+), <code>2</code> (-,+), <code>3</code> (-,-), or <code>4</code> (+,-).</p>`,
    examples: [
      {
        test: `assert quadrant(1, 1) == 1\nassert quadrant(-1, 1) == 2\nassert quadrant(-1, -1) == 3\nassert quadrant(1, -1) == 4\nassert quadrant(0, 0) == quadrant(-1e-10, 1) == quadrant(1, 1e-10) == 0\nprint("OK")`,
        expected: "OK"
      }
    ],
    starterCode: `from math import isclose

def quadrant(x: float, y: float) -> int:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `assert quadrant(1, 1) == 1\nassert quadrant(-1, 1) == 2\nassert quadrant(-1, -1) == 3\nassert quadrant(1, -1) == 4\nassert quadrant(0, 0) == quadrant(-1e-10, 1) == quadrant(1, 1e-10) == 0\nprint("OK")`,
        expected: "OK"
      }
    ],
    sampleSolution: `from math import isclose

def quadrant(x: float, y: float) -> int:
    if isclose(x, 0, abs_tol=1e-9) or isclose(y, 0, abs_tol=1e-9):
        return 0
    if x > 0:
        return 1 if y > 0 else 4
    return 2 if y > 0 else 3`,
    explanation: "Notice `math.isclose(x, 0)` has default `abs_tol=0.0`, so you MUST pass `abs_tol=1e-9` explicitly!"
  },
  {
    id: "m24a_q5",
    topic: 5,
    topicLabel: "Mock Exam 24A · Strings",
    type: "code_runner",
    difficulty: "Foundation",
    points: 10,
    penaltyPct: 10,
    title: "Even Parity Bit (compute_parity_bit)",
    promptHtml: `<p>Write <code>compute_parity_bit(sequence: str) -&gt; str</code> taking a binary string and returning <code>'0'</code> or <code>'1'</code> so the total number of <code>'1'</code> bits (sequence + parity bit) is even.</p>`,
    examples: [
      {
        test: `assert compute_parity_bit('101') == '0'\nassert compute_parity_bit('1110') == '1'\nassert compute_parity_bit('0000') == '0'\nassert compute_parity_bit('1111') == '0'\nprint("OK")`,
        expected: "OK"
      }
    ],
    starterCode: `def compute_parity_bit(sequence: str) -> str:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `assert compute_parity_bit('101') == '0'\nassert compute_parity_bit('1110') == '1'\nassert compute_parity_bit('0000') == '0'\nassert compute_parity_bit('1111') == '0'\nprint("OK")`,
        expected: "OK"
      }
    ],
    sampleSolution: `def compute_parity_bit(sequence: str) -> str:
    return str(sequence.count('1') % 2)`,
    explanation: "Count `'1'`s in `sequence`; if odd (`% 2 == 1`), return `'1'` to make total even, otherwise `'0'`."
  },
  {
    id: "m24a_q6",
    topic: 7,
    topicLabel: "Mock Exam 24A · Lists & Vectors",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Cauchy–Schwarz Inequality (cauchy_schwarz_inequality)",
    promptHtml: `<p>Write <code>cauchy_schwarz_inequality(u: list, v: list) -&gt; tuple</code> returning <code>((u · v)**2, |u|**2 * |v|**2)</code> for two vectors given as lists of numbers.</p>`,
    examples: [
      {
        test: `print('{:.0f} <= {:.0f}'.format(*cauchy_schwarz_inequality([1, 2, 3], [4, 5, 6])))\nprint('{:.0f} <= {:.0f}'.format(*cauchy_schwarz_inequality([3, 2, 3], [4, 5, 4])))`,
        expected: "1024 <= 1078\n1156 <= 1254"
      }
    ],
    starterCode: `def cauchy_schwarz_inequality(u: list, v: list) -> tuple:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print('{:.0f} <= {:.0f}'.format(*cauchy_schwarz_inequality([1, 2, 3], [4, 5, 6])))\nprint('{:.0f} <= {:.0f}'.format(*cauchy_schwarz_inequality([3, 2, 3], [4, 5, 4])))`,
        expected: "1024 <= 1078\n1156 <= 1254"
      }
    ],
    sampleSolution: `def cauchy_schwarz_inequality(u: list, v: list) -> tuple:
    dot = sum(a * b for a, b in zip(u, v))
    norm_u2 = sum(a * a for a in u)
    norm_v2 = sum(b * b for b in v)
    return (dot ** 2, norm_u2 * norm_v2)`,
    explanation: "Use `zip(u, v)` for the dot product and generator sums for squared norms."
  },
  {
    id: "m24a_q7",
    topic: 6,
    topicLabel: "Mock Exam 24A · Stateful Closures",
    type: "code_runner",
    difficulty: "Exam",
    points: 7,
    penaltyPct: 10,
    title: "Hot or Cold Game (create_game)",
    promptHtml: `<p>Write <code>create_game(secret: int)</code> returning a function <code>guess_fn(guess: int)</code> that prints <code>correct</code> if <code>guess == secret</code>; otherwise prints <code>hot</code> if <code>guess</code> is strictly closer to <code>secret</code> than the previous guess, and <code>cold</code> otherwise (including on the first guess).</p>`,
    examples: [
      {
        test: `game = create_game(10)\ngame(5)\ngame(8)\ngame(12)\ngame(10)`,
        expected: "cold\nhot\ncold\ncorrect"
      }
    ],
    starterCode: `def create_game(secret: int):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `game = create_game(10)\ngame(5)\ngame(8)\ngame(12)\ngame(10)`,
        expected: "cold\nhot\ncold\ncorrect"
      },
      {
        code: `g2 = create_game(0)\ng2(10)\ng2(-5)\ng2(-5)\ng2(0)`,
        expected: "cold\nhot\ncold\ncorrect"
      }
    ],
    sampleSolution: `def create_game(secret: int):
    prev = None
    def play(guess: int):
        nonlocal prev
        if guess == secret:
            print("correct")
        elif prev is not None and abs(guess - secret) < abs(prev - secret):
            print("hot")
        else:
            print("cold")
        prev = guess
    return play`,
    explanation: "Store `prev` in the enclosing scope with `nonlocal prev` and compare `abs(guess - secret)` against `abs(prev - secret)`."
  },
  {
    id: "m24a_q8",
    topic: 6,
    topicLabel: "Mock Exam 24A · Generators",
    type: "code_runner",
    difficulty: "Midterm",
    points: 7,
    penaltyPct: 10,
    title: "Linear Congruential Generator (lcg)",
    promptHtml: `<p>Write a generator function <code>lcg(a, c, m, x0)</code> yielding <code>x<sub>n</sub> = (a · x<sub>n-1</sub> + c) % m</code> one-by-one starting from <code>n = 1</code> (i.e. first yielded value is <code>x<sub>1</sub></code>).</p>`,
    examples: [
      {
        test: `g1 = lcg(4, 1, 9, 0)\nprint([next(g1) for _ in range(10)])`,
        expected: "[1, 5, 3, 4, 8, 6, 7, 2, 0, 1]"
      }
    ],
    starterCode: `def lcg(a: int, c: int, m: int, x0: int):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `g1 = lcg(4, 1, 9, 0)\nprint([next(g1) for _ in range(10)])`,
        expected: "[1, 5, 3, 4, 8, 6, 7, 2, 0, 1]"
      }
    ],
    sampleSolution: `def lcg(a: int, c: int, m: int, x0: int):
    x = x0
    while True:
        x = (a * x + c) % m
        yield x`,
    explanation: "Update `x` first inside `while True:` so `x1` is yielded first."
  },
  {
    id: "m24a_q9",
    topic: 6,
    topicLabel: "Mock Exam 24A · Variadic *args & Iterable",
    type: "code_runner",
    difficulty: "Exam",
    points: 7,
    penaltyPct: 10,
    title: "Flexible Product Function (product)",
    promptHtml: `<p>Write <code>product(*args)</code>:</p>
<ul><li>If a single <code>Iterable</code> argument is passed, return the product of its items.</li>
<li>If 2 or more arguments are passed (or a single numeric argument), return the product of all arguments.</li>
<li>If no arguments or an empty iterable is passed, return <code>1</code>.</li></ul>`,
    examples: [
      {
        test: `print(product([1, 2, 3, 4]))\nprint(product(2, 3, 4, 5))\nprint(product())\nprint(product([]))`,
        expected: "24\n120\n1\n1"
      }
    ],
    starterCode: `from collections.abc import Iterable

def product(*args):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(product([1, 2, 3, 4]))\nprint(product(2, 3, 4, 5))\nprint(product())\nprint(product([]))\nprint(product(7))`,
        expected: "24\n120\n1\n1\n7"
      }
    ],
    sampleSolution: `from collections.abc import Iterable

def product(*args):
    items = args[0] if len(args) == 1 and isinstance(args[0], Iterable) else args
    res = 1
    for x in items:
        res *= x
    return res`,
    explanation: "Unwrap `args[0]` only when `len(args) == 1` and `isinstance(args[0], Iterable)`."
  },
  {
    id: "m24a_q10",
    topic: 7,
    topicLabel: "Mock Exam 24A · Strings & Slicing",
    type: "code_runner",
    difficulty: "Exam",
    points: 7,
    penaltyPct: 10,
    title: "Shortest Repeating Prefix Encode (encode)",
    promptHtml: `<p>For any non-empty string <code>s</code>, we have <code>s == p * i + p[:j]</code> for some string <code>p</code>, positive integer <code>i</code>, and <code>0 &lt;= j &lt; len(p)</code>. Write <code>encode(s)</code> returning <code>(p, i, j)</code> for the <strong>shortest</strong> possible <code>p</code>.</p>`,
    examples: [
      {
        test: `print(encode('aaaa'))\nprint(encode('01010'))\nprint(encode('abcdef'))`,
        expected: "('a', 4, 0)\n('01', 2, 1)\n('abcdef', 1, 0)"
      }
    ],
    starterCode: `def encode(s):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(encode('aaaa'))\nprint(encode('01010'))\nprint(encode('abcdef'))\nprint(encode('abcab'))`,
        expected: "('a', 4, 0)\n('01', 2, 1)\n('abcdef', 1, 0)\n('abc', 1, 2)"
      }
    ],
    sampleSolution: `def encode(s):
    n = len(s)
    for k in range(1, n + 1):
        p = s[:k]
        i, j = divmod(n, k)
        if p * i + p[:j] == s:
            return (p, i, j)`,
    explanation: "Try prefix lengths `k` from `1` up to `len(s)`; the first one that reconstructs `s` via `divmod(len(s), k)` is guaranteed to be shortest."
  },
  {
    id: "m24a_q11",
    topic: 7,
    topicLabel: "Mock Exam 24A · Sieve of Eratosthenes",
    type: "code_runner",
    difficulty: "Exam",
    points: 7,
    penaltyPct: 10,
    title: "Goldbach Pairs up to 1,000,000 (goldbach_pairs)",
    promptHtml: `<p>A Goldbach pair for positive integer <code>n</code> is <code>(x, y)</code> where <code>x &lt;= y</code> are both prime and <code>x + y == n</code>. Write <code>goldbach_pairs(n: int) -&gt; list</code> returning all such tuples in ascending order of <code>x</code> (must be fast enough for <code>n = 100000</code> using Sieve of Eratosthenes!).</p>`,
    examples: [
      {
        test: `print(goldbach_pairs(2))\nprint(goldbach_pairs(4))\nprint(goldbach_pairs(6))\nprint(goldbach_pairs(8))\nprint(goldbach_pairs(10))`,
        expected: "[]\n[(2, 2)]\n[(3, 3)]\n[(3, 5)]\n[(3, 7), (5, 5)]"
      }
    ],
    starterCode: `def goldbach_pairs(n: int) -> list:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(goldbach_pairs(2))\nprint(goldbach_pairs(4))\nprint(goldbach_pairs(6))\nprint(goldbach_pairs(8))\nprint(goldbach_pairs(10))`,
        expected: "[]\n[(2, 2)]\n[(3, 3)]\n[(3, 5)]\n[(3, 7), (5, 5)]"
      },
      {
        code: `print(len(goldbach_pairs(1302)))\nprint(len(goldbach_pairs(100000)))`,
        expected: "53\n810"
      }
    ],
    sampleSolution: `def goldbach_pairs(n: int) -> list:
    if n < 4:
        return []
    is_prime = bytearray([1]) * (n + 1)
    is_prime[0] = is_prime[1] = 0
    for p in range(2, int(n ** 0.5) + 1):
        if is_prime[p]:
            is_prime[p * p : n + 1 : p] = bytearray(len(range(p * p, n + 1, p)))
    return [(x, n - x) for x in range(2, n // 2 + 1) if is_prime[x] and is_prime[n - x]]`,
    explanation: "Slice assignment on a `bytearray` sieve finds all primes up to `n` in milliseconds, then checks `is_prime[x] and is_prime[n - x]`."
  },
  {
    id: "m24a_q12",
    topic: 6,
    topicLabel: "Mock Exam 24A · Decorators & Generators",
    type: "code_runner",
    difficulty: "Exam",
    points: 7,
    penaltyPct: 10,
    title: "Recursive Return Trace Generator (to_generator)",
    promptHtml: `<p>Implement a decorator <code>to_generator(f)</code> that converts a recursive function <code>f</code> into a generator yielding the return values of all recursive calls in the order they are returned during execution of <code>f(*args, **kwargs)</code>.</p>`,
    examples: [
      {
        test: `@to_generator\ndef factorial(n):\n    return n * factorial(n - 1) if n > 0 else 1\n\nprint([i for i in factorial(1)])\nprint([i for i in factorial(3)])`,
        expected: "[1, 1]\n[1, 1, 2, 6]"
      }
    ],
    starterCode: `import functools

def to_generator(f):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `@to_generator\ndef factorial(n):\n    return n * factorial(n - 1) if n > 0 else 1\n\nprint([i for i in factorial(0)])\nprint([i for i in factorial(1)])\nprint([i for i in factorial(3)])`,
        expected: "[1]\n[1, 1]\n[1, 1, 2, 6]"
      },
      {
        code: `@to_generator\ndef fib(n):\n    return fib(n - 1) + fib(n - 2) if n > 1 else n\n\nprint(list(fib(3)))`,
        expected: "[1, 0, 1, 1, 2]"
      }
    ],
    sampleSolution: `import functools

def to_generator(f):
    active_results = None
    @functools.wraps(f)
    def wrapper(*args, **kwargs):
        nonlocal active_results
        if active_results is not None:
            val = f(*args, **kwargs)
            active_results.append(val)
            return val
        def gen():
            nonlocal active_results
            active_results = []
            try:
                val = f(*args, **kwargs)
                active_results.append(val)
                for item in active_results:
                    yield item
            finally:
                active_results = None
        return gen()
    return wrapper`,
    explanation: "On the outer call (`active_results is None`), return a generator object; during nested recursive calls, execute `f` normally and append each return value so expressions like `n * factorial(n - 1)` still receive numbers."
  },

  // =========================================================
  // GENERATED MOCK EXAM 25A PRACTICE SET (12 New Questions · 100 Marks)
  // =========================================================
  {
    id: "m25a_q1",
    topic: 2,
    topicLabel: "Generated 25A · Math & Formulas",
    type: "code_runner",
    difficulty: "Foundation",
    points: 8,
    penaltyPct: 10,
    title: "Logistic Sigmoid Function (sigmoid)",
    promptHtml: `<p>Write a function <code>sigmoid(x: float) -&gt; float</code> returning <code>σ(x) = 1 / (1 + e<sup>-x</sup>)</code> using <code>math.exp</code>.</p>`,
    examples: [
      {
        test: `print(f"{sigmoid(0):.4f}")\nprint(f"{sigmoid(2):.4f}")`,
        expected: "0.5000\n0.8808"
      }
    ],
    starterCode: `from math import exp

def sigmoid(x: float) -> float:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(f"{sigmoid(0):.4f}")\nprint(f"{sigmoid(2):.4f}")\nprint(f"{sigmoid(-2):.4f}")`,
        expected: "0.5000\n0.8808\n0.1192"
      }
    ],
    sampleSolution: `from math import exp

def sigmoid(x: float) -> float:
    return 1 / (1 + exp(-x))`,
    explanation: "Evaluate `1 / (1 + exp(-x))` with parentheses around the denominator."
  },
  {
    id: "m25a_q2",
    topic: 4,
    topicLabel: "Generated 25A · Optional Defaults",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Gaussian PDF (normal_pdf)",
    promptHtml: `<p>Write <code>normal_pdf(x, mu=0, sigma=1)</code> returning the Normal density <code>(1 / (σ√(2π))) · exp(-(x - μ)<sup>2</sup> / (2σ<sup>2</sup>))</code>, with default <code>mu=0</code>, <code>sigma=1</code>.</p>`,
    examples: [
      {
        test: `print(f"{normal_pdf(0):.6f}")\nprint(f"{normal_pdf(2, 2, 0.5):.6f}")`,
        expected: "0.398942\n0.797885"
      }
    ],
    starterCode: `from math import exp, pi, sqrt

def normal_pdf(x, mu=0, sigma=1):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(f"{normal_pdf(0):.6f}")\nprint(f"{normal_pdf(2, 2, 0.5):.6f}")\nprint(f"{normal_pdf(1, 0, 2):.6f}")`,
        expected: "0.398942\n0.797885\n0.176033"
      }
    ],
    sampleSolution: `from math import exp, pi, sqrt

def normal_pdf(x, mu=0, sigma=1):
    return exp(-((x - mu) ** 2) / (2 * sigma ** 2)) / (sigma * sqrt(2 * pi))`,
    explanation: "Combine `exp`, `sqrt`, and `pi` with default parameters `mu=0, sigma=1`."
  },
  {
    id: "m25a_q3",
    topic: 1,
    topicLabel: "Generated 25A · Binary Bitwise",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Binary Hamming Distance (hamming_distance)",
    promptHtml: `<p>Write <code>hamming_distance(a: int, b: int) -&gt; int</code> returning the number of bit positions at which non-negative integers <code>a</code> and <code>b</code> differ in binary.</p>`,
    examples: [
      {
        test: `print(hamming_distance(1, 4))\nprint(hamming_distance(7, 7))`,
        expected: "2\n0"
      }
    ],
    starterCode: `def hamming_distance(a: int, b: int) -> int:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(hamming_distance(1, 4))\nprint(hamming_distance(7, 7))\nprint(hamming_distance(9, 14))`,
        expected: "2\n0\n3"
      }
    ],
    sampleSolution: `def hamming_distance(a: int, b: int) -> int:
    return bin(a ^ b).count("1")`,
    explanation: "Bitwise XOR `a ^ b` puts a `1` at every position where `a` and `b` differ; count the `'1'` bits."
  },
  {
    id: "m25a_q4",
    topic: 6,
    topicLabel: "Generated 25A · *args",
    type: "code_runner",
    difficulty: "Exam",
    points: 8,
    penaltyPct: 10,
    title: "Numerically Stable Softmax (softmax)",
    promptHtml: `<p>Write <code>softmax(*args)</code> taking real numbers and returning a <code>tuple</code> of probabilities <code>exp(x_i - m) / sum(exp(x_j - m))</code> where <code>m = max(args)</code>.</p>`,
    examples: [
      {
        test: `print([round(p, 4) for p in softmax(1, 2, 3)])\nprint([round(p, 4) for p in softmax(1000, 1000)])`,
        expected: "[0.09, 0.2447, 0.6652]\n[0.5, 0.5]"
      }
    ],
    starterCode: `from math import exp

def softmax(*args):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print([round(p, 4) for p in softmax(1, 2, 3)])\nprint([round(p, 4) for p in softmax(1000, 1000)])\nassert isinstance(softmax(1, 2), tuple)`,
        expected: "[0.09, 0.2447, 0.6652]\n[0.5, 0.5]"
      }
    ],
    sampleSolution: `from math import exp

def softmax(*args):
    m = max(args)
    exps = [exp(x - m) for x in args]
    total = sum(exps)
    return tuple(e / total for e in exps)`,
    explanation: "Subtracting `max(args)` prevents overflow on large inputs like `1000`."
  },
  {
    id: "m25a_q5",
    topic: 7,
    topicLabel: "Generated 25A · Sequences",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Cosine Similarity (cosine_similarity)",
    promptHtml: `<p>Write <code>cosine_similarity(u, v)</code> returning <code>(u · v) / (||u|| · ||v||)</code> for two non-zero numeric sequences <code>u</code> and <code>v</code>.</p>`,
    examples: [
      {
        test: `print(f"{cosine_similarity([1, 0], [0, 1]):.4f}")\nprint(f"{cosine_similarity([1, 2, 3], [2, 4, 6]):.4f}")`,
        expected: "0.0000\n1.0000"
      }
    ],
    starterCode: `from math import sqrt

def cosine_similarity(u, v):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(f"{cosine_similarity([1, 0], [0, 1]):.4f}")\nprint(f"{cosine_similarity([1, 2, 3], [2, 4, 6]):.4f}")\nprint(f"{cosine_similarity([1, 2], [2, 1]):.4f}")`,
        expected: "0.0000\n1.0000\n0.8000"
      }
    ],
    sampleSolution: `from math import sqrt

def cosine_similarity(u, v):
    dot = sum(a * b for a, b in zip(u, v))
    nu = sqrt(sum(a * a for a in u))
    nv = sqrt(sum(b * b for b in v))
    return dot / (nu * nv)`,
    explanation: "Compute dot product divided by the product of Euclidean norms."
  },
  {
    id: "m25a_q6",
    topic: 5,
    topicLabel: "Generated 25A · Strings",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Reverse Word Order (reverse_words)",
    promptHtml: `<p>Write <code>reverse_words(text: str) -&gt; str</code> returning a string with words in reverse order separated by a single space (collapsing extra whitespace).</p>`,
    examples: [
      {
        test: `print(repr(reverse_words("  hello   world  python ")))`,
        expected: "'python world hello'"
      }
    ],
    starterCode: `def reverse_words(text: str) -> str:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(repr(reverse_words("  hello   world  python ")))\nprint(repr(reverse_words("CS1302\\tis\\nfun")))`,
        expected: "'python world hello'\n'fun is CS1302'"
      }
    ],
    sampleSolution: `def reverse_words(text: str) -> str:
    return " ".join(text.split()[::-1])`,
    explanation: "`text.split()` strips and collapses whitespace, `[::-1]` reverses the word list, and `' '.join(...)` joins with single spaces."
  },
  {
    id: "m25a_q7",
    topic: 8,
    topicLabel: "Generated 25A · Sets",
    type: "code_runner",
    difficulty: "Exam",
    points: 9,
    penaltyPct: 10,
    title: "Check Exact Set Partition (is_partition)",
    promptHtml: `<p>A list <code>P</code> of non-empty sets is a <strong>partition</strong> of set <code>S</code> if the sets in <code>P</code> are pairwise disjoint and their union equals <code>S</code>. Write <code>is_partition(S, P)</code> returning a <code>bool</code>.</p>`,
    examples: [
      {
        test: `print(is_partition({1, 2, 3, 4}, [{1, 2}, {3, 4}]))\nprint(is_partition({1, 2, 3}, [{1, 2}, {2, 3}]))\nprint(is_partition({1, 2}, [{1}, set(), {2}]))`,
        expected: "True\nFalse\nFalse"
      }
    ],
    starterCode: `def is_partition(S: set, P: list) -> bool:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(is_partition({1, 2, 3, 4}, [{1, 2}, {3, 4}]))\nprint(is_partition({1, 2, 3}, [{1, 2}, {2, 3}]))\nprint(is_partition({1, 2}, [{1}, set(), {2}]))\nprint(is_partition(set(), []))`,
        expected: "True\nFalse\nFalse\nTrue"
      }
    ],
    sampleSolution: `def is_partition(S: set, P: list) -> bool:
    if any(len(part) == 0 for part in P):
        return False
    union = set()
    for part in P:
        if union & part:
            return False
        union |= part
    return union == S`,
    explanation: "Ensure no part is empty, no two parts overlap (`union & part` is empty), and the full union equals `S`."
  },
  {
    id: "m25a_q8",
    topic: 3,
    topicLabel: "Generated 25A · Conditionals",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Classify Triangle (triangle_type)",
    promptHtml: `<p>Write <code>triangle_type(a, b, c)</code> returning <code>'invalid'</code> if side lengths cannot form a positive-area triangle, else <code>'equilateral'</code>, <code>'isosceles'</code>, or <code>'scalene'</code>.</p>`,
    examples: [
      {
        test: `print(triangle_type(3, 3, 3))\nprint(triangle_type(3, 3, 5))\nprint(triangle_type(3, 4, 5))\nprint(triangle_type(1, 2, 3))`,
        expected: "equilateral\nisosceles\nscalene\ninvalid"
      }
    ],
    starterCode: `def triangle_type(a, b, c):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `print(triangle_type(3, 3, 3))\nprint(triangle_type(3, 3, 5))\nprint(triangle_type(3, 4, 5))\nprint(triangle_type(1, 2, 3))\nprint(triangle_type(-1, 2, 2))`,
        expected: "equilateral\nisosceles\nscalene\ninvalid\ninvalid"
      }
    ],
    sampleSolution: `def triangle_type(a, b, c):
    x, y, z = sorted((a, b, c))
    if x <= 0 or x + y <= z:
        return "invalid"
    if x == z:
        return "equilateral"
    if x == y or y == z:
        return "isosceles"
    return "scalene"`,
    explanation: "Sort sides `(x, y, z)` so checking triangle inequality reduces to `x > 0 and x + y > z`."
  },
  {
    id: "m25a_q9",
    topic: 6,
    topicLabel: "Generated 25A · Generators",
    type: "code_runner",
    difficulty: "Midterm",
    points: 8,
    penaltyPct: 10,
    title: "Collatz Sequence Generator (collatz)",
    promptHtml: `<p>Write a generator <code>collatz(n: int)</code> starting at positive integer <code>n</code>, yielding each term until reaching <code>1</code> (inclusive), where next term is <code>n // 2</code> if even, else <code>3 * n + 1</code>.</p>`,
    examples: [
      {
        test: `print(list(collatz(6)))\nprint(list(collatz(1)))`,
        expected: "[6, 3, 10, 5, 16, 8, 4, 2, 1]\n[1]"
      }
    ],
    starterCode: `def collatz(n: int):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `import types\ng = collatz(6)\nassert isinstance(g, types.GeneratorType)\nprint(list(g))\nprint(list(collatz(1)))`,
        expected: "[6, 3, 10, 5, 16, 8, 4, 2, 1]\n[1]"
      }
    ],
    sampleSolution: `def collatz(n: int):
    while n != 1:
        yield n
        n = n // 2 if n % 2 == 0 else 3 * n + 1
    yield 1`,
    explanation: "Yield `n` at each step while `n != 1`, then yield `1` at the end."
  },
  {
    id: "m25a_q10",
    topic: 8,
    topicLabel: "Generated 25A · Dictionaries & Sets",
    type: "code_runner",
    difficulty: "Exam",
    points: 9,
    penaltyPct: 10,
    title: "Inverted Word Index (inverted_index)",
    promptHtml: `<p>Given a list of document strings <code>docs</code>, write <code>inverted_index(docs)</code> returning a dict mapping each lowercase word to the <code>set</code> of document indices (0-based) in which it appears.</p>`,
    examples: [
      {
        test: `docs = ["Python is fun", "CS1302 uses Python"]\nassert inverted_index(docs) == {"python": {0, 1}, "is": {0}, "fun": {0}, "cs1302": {1}, "uses": {1}}\nprint("OK")`,
        expected: "OK"
      }
    ],
    starterCode: `def inverted_index(docs: list) -> dict:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `docs = ["Python is fun", "CS1302 uses Python"]\nassert inverted_index(docs) == {"python": {0, 1}, "is": {0}, "fun": {0}, "cs1302": {1}, "uses": {1}}\nassert inverted_index([]) == {}\nprint("OK")`,
        expected: "OK"
      }
    ],
    sampleSolution: `def inverted_index(docs: list) -> dict:
    idx = {}
    for doc_id, text in enumerate(docs):
        for word in text.lower().split():
            idx.setdefault(word, set()).add(doc_id)
    return idx`,
    explanation: "Use `enumerate(docs)`, `text.lower().split()`, and `idx.setdefault(word, set()).add(doc_id)`."
  },
  {
    id: "m25a_q11",
    topic: 7,
    topicLabel: "Generated 25A · Sequences & Mutability",
    type: "code_runner",
    difficulty: "Exam",
    points: 9,
    penaltyPct: 10,
    title: "Deduplicate Preserving Order (dedup_preserve_order)",
    promptHtml: `<p>Write <code>dedup_preserve_order(lst)</code> returning a new list keeping only the first occurrence of each element without mutating <code>lst</code>. Do <strong>not</strong> assume elements are hashable (lists/dicts may appear inside <code>lst</code>).</p>`,
    examples: [
      {
        test: `print(dedup_preserve_order([[1], [2], [1], {}, {}, 3]))`,
        expected: "[[1], [2], {}, 3]"
      }
    ],
    starterCode: `def dedup_preserve_order(lst: list) -> list:
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `orig = [[1], [2], [1], {}, {}, 3]\nprint(dedup_preserve_order(orig))\nassert orig == [[1], [2], [1], {}, {}, 3]\nprint(dedup_preserve_order([1, 2, 1, 3, 2]))`,
        expected: "[[1], [2], {}, 3]\n[1, 2, 3]"
      }
    ],
    sampleSolution: `def dedup_preserve_order(lst: list) -> list:
    res = []
    for item in lst:
        if item not in res:
            res.append(item)
    return res`,
    explanation: "Checking `item not in res` uses `==` rather than hashing, so unhashable items like lists and dicts work safely."
  },
  {
    id: "m25a_q12",
    topic: 6,
    topicLabel: "Generated 25A · Decorators",
    type: "code_runner",
    difficulty: "Exam",
    points: 9,
    penaltyPct: 10,
    title: "Call Limit Decorator (limit_calls)",
    promptHtml: `<p>Implement <code>limit_calls(max_calls: int)</code> returning a decorator that allows the decorated function to be called at most <code>max_calls</code> times. On any call beyond the limit, return <code>None</code> instead of calling the function.</p>`,
    examples: [
      {
        test: `@limit_calls(2)\ndef add(a, b):\n    return a + b\n\nprint(add(1, 2), add(3, 4), add(5, 6))`,
        expected: "3 7 None"
      }
    ],
    starterCode: `from functools import wraps

def limit_calls(max_calls: int):
    # YOUR CODE HERE
    pass`,
    tests: [
      {
        code: `@limit_calls(2)\ndef add(a, b):\n    return a + b\n\nprint(add(1, 2), add(3, 4), add(5, 6))\nprint(add(10, 20))`,
        expected: "3 7 None\nNone"
      }
    ],
    sampleSolution: `from functools import wraps

def limit_calls(max_calls: int):
    def decorator(f):
        calls = 0
        @wraps(f)
        def wrapper(*args, **kwargs):
            nonlocal calls
            if calls >= max_calls:
                return None
            calls += 1
            return f(*args, **kwargs)
        return wrapper
    return decorator`,
    explanation: "Track `calls` via `nonlocal` inside `wrapper` and return `None` once `calls >= max_calls`."
  }
];
