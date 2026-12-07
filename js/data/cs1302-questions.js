// Verified CS1302 Question Bank derived from ccha23/cs1302 (Lectures 1-9, Labs 0-9, LectureX Review)
// Question types:
// - mcq_single: { options: string[], answer: number }
// - mcq_multi:  { options: string[], answer: number[] }
// - text:       { acceptedAnswers: string[], caseSensitive?: boolean, numericTolerance?: number }
// - code:       { starterCode: string, testCode: string, sampleSolution: string }

export const CS1302_QUESTIONS = [
  // =========================================================
  // TOPIC 1 & LAB 0-1: Computer Architecture, Binary & Setup
  // =========================================================
  {
    id: "t1_q1",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Binary Representation & Transistors",
    promptHtml: `<p>Why do modern digital computers primarily use binary (<code>0</code> and <code>1</code>) representation internally?</p>`,
    options: [
      "Because binary numbers always require fewer digits than decimal numbers.",
      "Because electronic switches (transistors) reliably distinguish two distinct voltage states (ON/OFF).",
      "Because Python syntax can only process base-2 integers.",
      "Because floating-point numbers cannot be stored in decimal."
    ],
    answer: 1,
    explanation: "Electronic circuits and transistors operate most reliably with two distinct states (high/low voltage, ON/OFF), making base-2 representation natural and noise-tolerant."
  },
  {
    id: "t1_q2",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "text",
    difficulty: "Foundation",
    points: 1,
    title: "Unsigned Byte to Decimal",
    promptHtml: `<p>In an 8-bit unsigned binary representation, what decimal integer does <code>00101101</code> represent?</p>`,
    acceptedAnswers: ["45"],
    explanation: "00101101₂ = 32 + 8 + 4 + 1 = 45."
  },
  {
    id: "t1_q3",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "8-bit Two's Complement Negative Number",
    promptHtml: `<p>In 8-bit <strong>two's complement</strong> signed integer representation, what decimal value does <code>11111011</code> represent?</p>`,
    acceptedAnswers: ["-5"],
    explanation: "Since the leading bit is 1, it is negative. Invert bits -> 00000100, add 1 -> 00000101 (5), so the value is -5. Equivalently: -128 + 64 + 32 + 16 + 8 + 2 + 1 = -5."
  },
  {
    id: "t1_q4",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Programming Language Generations",
    promptHtml: `<p>Which statements below are correct about programming languages and Python?</p>`,
    options: [
      "Machine language consists of binary instructions directly executed by the CPU.",
      "Python is a high-level programming language whose code is easier for humans to read and maintain than assembly language.",
      "Assembly language is completely portable across different CPU architectures without modification.",
      "Python uses an interpreter to execute code rather than requiring manual compilation to machine code beforehand."
    ],
    answer: [0, 1, 3],
    explanation: "A, B, and D are correct. C is false because assembly language is tied to a specific CPU instruction set architecture (ISA)."
  },
  {
    id: "t1_q5",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "CPU Components",
    promptHtml: `<p>Which component of a computer is responsible for fetching instructions from memory, decoding them, and executing arithmetic/logic operations?</p>`,
    options: [
      "Hard Disk Drive (HDD)",
      "Central Processing Unit (CPU)",
      "Network Interface Card (NIC)",
      "Read-Only Bootloader"
    ],
    answer: 1,
    explanation: "The CPU (Central Processing Unit) performs the fetch-decode-execute cycle using its control unit, registers, and ALU."
  },
  {
    id: "t1_q6",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "text",
    difficulty: "Foundation",
    points: 1,
    title: "Decimal to 8-bit Binary",
    promptHtml: `<p>Convert the decimal integer <code>75</code> to an 8-bit unsigned binary string (include leading zeros so the answer has 8 bits).</p>`,
    acceptedAnswers: ["01001011", "0b01001011"],
    explanation: "75 = 64 + 8 + 2 + 1 = 01001011₂."
  },
  {
    id: "t1_q7",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Lab 0 Debugger Breakpoints",
    promptHtml: `<p>When debugging Python code in JupyterLab / VS Code, what happens when execution hits a <strong>breakpoint</strong>?</p>`,
    options: [
      "The program deletes the line and skips it permanently.",
      "Execution pauses before that line runs so you can inspect variables and the call stack.",
      "The entire Python kernel restarts and clears all memory.",
      "Python automatically fixes any TypeError on that line."
    ],
    answer: 1,
    explanation: "A breakpoint pauses program execution at a chosen line so you can inspect variable state, step line-by-line, and examine the call stack."
  },
  {
    id: "t1_q8",
    topic: 1,
    topicLabel: "Topic 1 · Architecture & Binary",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Range of n-bit Two's Complement",
    promptHtml: `<p>What is the exact range of integers representable in an 8-bit two's complement signed system?</p>`,
    options: [
      "-127 to 127",
      "-128 to 127",
      "-128 to 128",
      "0 to 255"
    ],
    answer: 1,
    explanation: "An n-bit two's complement system represents integers from -2^(n-1) to 2^(n-1) - 1. For n = 8, that is -128 to 127."
  },

  // =========================================================
  // TOPIC 2 & LAB 2: Values, Variables, Expressions & Formatting
  // =========================================================
  {
    id: "t2_q1",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Foundation",
    points: 1,
    title: "Power Associativity & Unary Negation",
    promptHtml: `<p>What is the exact value of the Python expression below?</p>
<pre><code>-2 ** 2 ** 3</code></pre>`,
    acceptedAnswers: ["-256"],
    explanation: "Exponentiation (**) has higher precedence than unary minus (-) and is right-associative! So -2 ** 2 ** 3 parses as -(2 ** (2 ** 3)) = -(2 ** 8) = -256."
  },
  {
    id: "t2_q2",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Floor Division & Modulo with Negatives",
    promptHtml: `<p>What does the following Python code print?</p>
<pre><code>print(-7 // 3, -7 % 3)</code></pre>`,
    scratchCode: "print(-7 // 3, -7 % 3)",
    acceptedAnswers: ["-3 2"],
    explanation: "Python's // rounds toward negative infinity (floor): -7 / 3 = -2.333..., floored to -3. Then (-3) * 3 + 2 = -7, so -7 % 3 == 2."
  },
  {
    id: "t2_q3",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Banker's Rounding in Python",
    promptHtml: `<p>What is the output of:</p>
<pre><code>print(round(2.5), round(3.5))</code></pre>`,
    scratchCode: "print(round(2.5), round(3.5))",
    acceptedAnswers: ["2 4"],
    explanation: "Python 3 uses round-half-to-even (banker's rounding): 2.5 rounds to even 2, while 3.5 rounds to even 4."
  },
  {
    id: "t2_q4",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Valid Python Identifiers",
    promptHtml: `<p>Which of the following are <strong>valid</strong> variable names (identifiers) in Python 3?</p>`,
    options: [
      "<code>_cs1302_score</code>",
      "<code>2nd_place</code>",
      "<code>total$amount</code>",
      "<code>studentName2</code>"
    ],
    answer: [0, 3],
    explanation: "Identifiers may contain letters, digits, and underscores, and cannot start with a digit or contain '$'. Thus _cs1302_score and studentName2 are valid."
  },
  {
    id: "t2_q5",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Return Type of input()",
    promptHtml: `<p>Suppose the user enters <code>42</code> when running <code>x = input("Enter: ")</code>. What is <code>type(x * 2)</code> and its value?</p>`,
    options: [
      "<code>int</code>, <code>84</code>",
      "<code>str</code>, <code>'4242'</code>",
      "<code>float</code>, <code>84.0</code>",
      "It raises a <code>TypeError</code>."
    ],
    answer: 1,
    explanation: "input() always returns a str. Multiplying a string '42' by integer 2 repeats the string twice, yielding '4242'."
  },
  {
    id: "t2_q6",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Floating-Point Representation",
    promptHtml: `<p>What does <code>0.1 + 0.2 == 0.3</code> evaluate to in Python, and why?</p>`,
    scratchCode: "print(0.1 + 0.2)\nprint(0.1 + 0.2 == 0.3)",
    options: [
      "<code>True</code>, because Python stores decimal floats with infinite precision.",
      "<code>False</code>, because 0.1 and 0.2 cannot be represented exactly in binary floating point (IEEE 754).",
      "<code>True</code>, because Python rounds floats to 1 decimal place before comparing.",
      "It raises a <code>FloatingPointError</code>."
    ],
    answer: 1,
    explanation: "In IEEE 754 binary floating-point, 0.1 + 0.2 evaluates to 0.30000000000000004, which is not strictly equal to 0.3."
  },
  {
    id: "t2_q7",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Operator Precedence Mix",
    promptHtml: `<p>Evaluate the following Python expression:</p>
<pre><code>10 + 3 * 2 ** 2 - 15 // 4</code></pre>`,
    scratchCode: "print(10 + 3 * 2 ** 2 - 15 // 4)",
    acceptedAnswers: ["19"],
    explanation: "2 ** 2 = 4; 3 * 4 = 12; 15 // 4 = 3; then 10 + 12 - 3 = 19."
  },
  {
    id: "t2_q8",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "String Formatting Alignment",
    promptHtml: `<p>What is the exact output printed by the code below (pay attention to spacing)?</p>
<pre><code>print(f"{'CS':>4}{1302:05d}")</code></pre>`,
    scratchCode: "print(f\"{'CS':>4}{1302:05d}\")",
    acceptedAnswers: ["  CS01302"],
    explanation: "{'CS':>4} right-aligns 'CS' in width 4 ('  CS'), and {1302:05d} zero-pads 1302 to 5 digits ('01302'). Concatenated: '  CS01302'."
  },
  {
    id: "t2_q9",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Bool Conversion of Non-Empty Strings",
    promptHtml: `<p>What does <code>bool("False")</code> evaluate to in Python?</p>`,
    options: [
      "<code>False</code>",
      "<code>True</code>",
      "<code>None</code>",
      "<code>ValueError</code>"
    ],
    answer: 1,
    explanation: "Any non-empty string in Python is truthy. Only the empty string '' converts to False."
  },
  {
    id: "t2_q10",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Augmented Assignment",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>x = 5
x *= 2 + 3
print(x)</code></pre>`,
    scratchCode: "x = 5\nx *= 2 + 3\nprint(x)",
    acceptedAnswers: ["25"],
    explanation: "The right-hand side (2 + 3 = 5) is evaluated completely before applying *=, so x = 5 * 5 = 25."
  },

  // =========================================================
  // TOPIC 3 & LAB 3a/3b: Conditionals & Iteration
  // =========================================================
  {
    id: "t3_q1",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Short-Circuit Value of 'or' and 'and'",
    promptHtml: `<p>In Python, <code>and</code> and <code>or</code> return one of their operands rather than strictly <code>bool</code>. What does this expression evaluate to?</p>
<pre><code>print(1 or 2 and 3, 0 or "" or "CS1302")</code></pre>`,
    scratchCode: 'print(1 or 2 and 3, 0 or "" or "CS1302")',
    acceptedAnswers: ["1 CS1302"],
    explanation: "'and' has higher precedence than 'or', and 'or' short-circuits: 1 is truthy so `1 or ...` returns 1 immediately. In `0 or \"\" or \"CS1302\"`, 0 and \"\" are falsy, so it returns \"CS1302\"."
  },
  {
    id: "t3_q2",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "Chained Comparison Subtlety",
    promptHtml: `<p>What is the value of the Python expression <code>(1 &lt; 2) == True</code> versus <code>1 &lt; 2 == True</code>?</p>`,
    scratchCode: "print((1 < 2) == True)\nprint(1 < 2 == True)",
    options: [
      "<code>True</code> and <code>True</code>",
      "<code>True</code> and <code>False</code>",
      "<code>False</code> and <code>True</code>",
      "<code>False</code> and <code>False</code>"
    ],
    answer: 1,
    explanation: "(1 < 2) == True is True == True -> True. However, 1 < 2 == True is a chained comparison equivalent to (1 < 2) and (2 == True), which is True and False -> False!"
  },
  {
    id: "t3_q3",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Loop-Else Construct",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>for n in range(2, 6):
    if n % 4 == 0:
        print("Found", end=" ")
        break
else:
    print("Done", end=" ")
print("End")</code></pre>`,
    scratchCode: 'for n in range(2, 6):\n    if n % 4 == 0:\n        print("Found", end=" ")\n        break\nelse:\n    print("Done", end=" ")\nprint("End")',
    acceptedAnswers: ["Found End"],
    explanation: "When n == 4, `break` exits the loop early, so the loop's `else` clause is skipped! Only 'Found End' is printed."
  },
  {
    id: "t3_q4",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "When Does for...else Execute?",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>for i in range(3):
    if i == 1:
        continue
    print(i, end="")
else:
    print("!")</code></pre>`,
    scratchCode: 'for i in range(3):\n    if i == 1:\n        continue\n    print(i, end="")\nelse:\n    print("!")',
    acceptedAnswers: ["02!"],
    explanation: "`continue` skips printing 1, but the loop still finishes normally without `break`, so the `else` block runs and prints `!`. Output: 02!."
  },
  {
    id: "t3_q5",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Foundation",
    points: 1,
    title: "Countdown range()",
    promptHtml: `<p>What does <code>list(range(4, -1, -2))</code> evaluate to?</p>`,
    scratchCode: "print(list(range(4, -1, -2)))",
    acceptedAnswers: ["[4, 2, 0]"],
    explanation: "Starting at 4, stepping by -2 while strictly greater than -1 yields 4, 2, 0 -> [4, 2, 0]."
  },
  {
    id: "t3_q6",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Dangling Else / Indentation & Syntax",
    promptHtml: `<p>Which statements are true about <code>if</code> / <code>elif</code> / <code>else</code> and loops in Python?</p>`,
    options: [
      "An <code>else</code> block is matched to the <code>if</code>, <code>for</code>, or <code>while</code> header at the exact same indentation level.",
      "A <code>for</code> loop can only iterate over <code>range</code> objects.",
      "A <code>while</code> loop checks its condition before each iteration.",
      "Any <code>for</code> loop over a finite sequence can be rewritten as an equivalent <code>while</code> loop."
    ],
    answer: [0, 2, 3],
    explanation: "Python uses indentation to match else blocks, while loops test before each iteration, and any for loop can be converted to a while loop. B is false because for loops iterate over any iterable (strings, lists, generators, etc.)."
  },
  {
    id: "t3_q7",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Nested Loop Counter",
    promptHtml: `<p>What number is printed at the end?</p>
<pre><code>count = 0
for i in range(1, 5):
    for j in range(i):
        count += 1
print(count)</code></pre>`,
    scratchCode: "count = 0\nfor i in range(1, 5):\n    for j in range(i):\n        count += 1\nprint(count)",
    acceptedAnswers: ["10"],
    explanation: "i takes values 1, 2, 3, 4, so the inner loop runs 1 + 2 + 3 + 4 = 10 times."
  },
  {
    id: "t3_q8",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Improved Quadratic Equation Solver (Lab 3a)",
    promptHtml: `<p>In Lab 3a's quadratic solver for <code>ax<sup>2</sup> + bx + c = 0</code>, what happens if <code>a = 0</code>, <code>b = 0</code>, and <code>c = 5</code>?</p>`,
    options: [
      "There are infinitely many solutions.",
      "There are no real or complex solutions (contradiction <code>5 = 0</code>).",
      "The unique solution is <code>x = 0</code>.",
      "The discriminant is positive so there are two distinct roots."
    ],
    answer: 1,
    explanation: "When a = 0 and b = 0, the equation reduces to c = 0. If c != 0 (like 5 = 0), there is no solution."
  },
  {
    id: "t3_q9",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "While Loop Trace",
    promptHtml: `<p>What is printed by the following code?</p>
<pre><code>n = 13
res = ""
while n > 0:
    res = str(n % 2) + res
    n //= 2
print(res)</code></pre>`,
    scratchCode: 'n = 13\nres = ""\nwhile n > 0:\n    res = str(n % 2) + res\n    n //= 2\nprint(res)',
    acceptedAnswers: ["1101"],
    explanation: "This is Lab 3b's decimal-to-binary conversion algorithm! 13 in binary is 1101."
  },
  {
    id: "t3_q10",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Using math.isclose",
    promptHtml: `<p>Which condition best checks whether floating-point values <code>a</code> and <code>b</code> are approximately equal within a small relative tolerance in CS1302?</p>`,
    options: [
      "<code>a == b</code>",
      "<code>a is b</code>",
      "<code>math.isclose(a, b)</code>",
      "<code>round(a) == round(b)</code>"
    ],
    answer: 2,
    explanation: "math.isclose(a, b) handles floating-point rounding inaccuracies using relative and absolute tolerances."
  },

  // =========================================================
  // TOPIC 4 & LAB 4: Functions, Scope & Random
  // =========================================================
  {
    id: "t4_q1",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "text",
    difficulty: "Foundation",
    points: 1,
    title: "Return Value of print()",
    promptHtml: `<p>What is the exact output of running:</p>
<pre><code>def greet(name):
    print("Hi", name)

print(greet("Ada"))</code></pre>`,
    scratchCode: 'def greet(name):\n    print("Hi", name)\n\nprint(greet("Ada"))',
    acceptedAnswers: ["Hi Ada\nNone", "Hi Ada None"],
    explanation: "greet('Ada') prints 'Hi Ada' and then returns None (because it has no return statement). The outer print() then prints None."
  },
  {
    id: "t4_q2",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "UnboundLocalError in Python Scope",
    promptHtml: `<p>What happens when you run the code below?</p>
<pre><code>x = 10
def f():
    print(x)
    x = 20
f()</code></pre>`,
    scratchCode: "x = 10\ndef f():\n    print(x)\n    x = 20\nf()",
    options: [
      "Prints <code>10</code>",
      "Prints <code>20</code>",
      "Raises <code>UnboundLocalError</code>",
      "Prints <code>None</code>"
    ],
    answer: 2,
    explanation: "Because `x = 20` assigns to `x` inside `f`, Python treats `x` as a local variable throughout `f`. Reading `x` before assigning to it raises UnboundLocalError."
  },
  {
    id: "t4_q3",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Default Arguments & Keyword Arguments",
    promptHtml: `<p>Given <code>def power(base, exp=2): return base ** exp</code>, which function calls are valid and return <code>8</code>?</p>`,
    options: [
      "<code>power(2, 3)</code>",
      "<code>power(exp=3, base=2)</code>",
      "<code>power(base=2, 3)</code>",
      "<code>power(2, exp=3)</code>"
    ],
    answer: [0, 1, 3],
    explanation: "Positional arguments cannot follow keyword arguments in Python, so power(base=2, 3) is a SyntaxError. All others return 8."
  },
  {
    id: "t4_q4",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "random.randint Bounds",
    promptHtml: `<p>To simulate rolling a standard 6-sided die (returning integers 1, 2, 3, 4, 5, or 6 equally likely), which call is correct?</p>`,
    options: [
      "<code>random.randint(1, 6)</code>",
      "<code>random.randint(1, 7)</code>",
      "<code>random.randrange(1, 6)</code>",
      "<code>int(random.random() * 6)</code>"
    ],
    answer: 0,
    explanation: "random.randint(a, b) includes BOTH endpoints a and b, whereas random.randrange(1, 6) excludes 6 and int(random.random() * 6) produces 0..5."
  },
  {
    id: "t4_q5",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Parameter Passing (Immutable int)",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>def inc(x):
    x += 1
    return x

a = 5
inc(a)
print(a)</code></pre>`,
    scratchCode: "def inc(x):\n    x += 1\n    return x\n\na = 5\ninc(a)\nprint(a)",
    acceptedAnswers: ["5"],
    explanation: "The return value of inc(a) is ignored, and integers are immutable, so rebinding local parameter `x` inside `inc` does not change `a`."
  },
  {
    id: "t4_q6",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Docstrings in Functions",
    promptHtml: `<p>Where should a function's docstring be placed so that <code>help(my_func)</code> displays it?</p>`,
    options: [
      "As a <code>#</code> comment immediately above the <code>def</code> line",
      "As the very first statement (a string literal) inside the function body",
      "After the <code>return</code> statement",
      "Inside the function's argument parentheses"
    ],
    answer: 1,
    explanation: "A docstring is a string literal occurring as the first statement in a module, function, class, or method definition; Python stores it in __doc__."
  },
  {
    id: "t4_q7",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Mastermind Exact Match Logic (Lab 4)",
    promptHtml: `<p>In Lab 4 Mastermind, given <code>code = "RGBY"</code> and <code>guess = "RYYB"</code>, how many <strong>black pegs</strong> (exact color &amp; position matches) are awarded?</p>`,
    acceptedAnswers: ["1"],
    explanation: "Only index 0 ('R' == 'R') matches in both color and position. Indices 1, 2, 3 do not match positionally, so there is 1 black peg."
  },
  {
    id: "t4_q8",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Lambda Expressions",
    promptHtml: `<p>What does <code>(lambda x, y=3: x * y)(4)</code> return?</p>`,
    scratchCode: "print((lambda x, y=3: x * y)(4))",
    options: [
      "<code>12</code>",
      "<code>7</code>",
      "<code>TypeError</code>",
      "<code>None</code>"
    ],
    answer: 0,
    explanation: "Lambda functions support default parameter values just like def functions: x=4, y=3 -> 4 * 3 = 12."
  },

  // =========================================================
  // TOPIC 5 & LAB 5: Objects, Strings, Files, Aliasing, Pandas
  // =========================================================
  {
    id: "t5_q1",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Properties of str in Python (CS1302 Classic)",
    promptHtml: `<p>Which statements below are correct about the string type <code>str</code> in Python?</p>`,
    options: [
      "A character is a string of length 1.",
      "A literal string can be delimited by single quotation marks, double quotation marks, or triple single/double quotation marks.",
      "A string is iterable.",
      "The last character of a string has an index equal to the length of the string."
    ],
    answer: [0, 1, 2],
    explanation: "A, B, and C are correct. D is false because Python uses 0-based indexing: the last character of non-empty string s is at index len(s) - 1 (or -1)."
  },
  {
    id: "t5_q2",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "type and object Relationship",
    promptHtml: `<p>In Lecture 5 ("chicken and egg relationship"), what does the following print?</p>
<pre><code>print(isinstance(type, object), isinstance(object, type))</code></pre>`,
    scratchCode: "print(isinstance(type, object), isinstance(object, type))",
    acceptedAnswers: ["True True"],
    explanation: "Everything in Python is an object (so `type` is an instance of `object`), and `object` is a class/type (so `object` is an instance of `type`). Both are True!"
  },
  {
    id: "t5_q3",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Operator Overloading & NotImplemented",
    promptHtml: `<p>What does <code>(1).__add__(1.0)</code> evaluate to in Python?</p>`,
    scratchCode: "print(repr((1).__add__(1.0)))",
    options: [
      "<code>2.0</code>",
      "<code>2</code>",
      "<code>NotImplemented</code>",
      "<code>None</code>"
    ],
    answer: 2,
    explanation: "int.__add__ only handles ints and returns the singleton NotImplemented for float arguments; Python then falls back to (1.0).__radd__(1)."
  },
  {
    id: "t5_q4",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "text",
    difficulty: "Foundation",
    points: 1,
    title: "String Immutability & Methods",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>s = "  cityu cs1302  "
s.strip().upper()
print(repr(s))</code></pre>`,
    scratchCode: 's = "  cityu cs1302  "\ns.strip().upper()\nprint(repr(s))',
    acceptedAnswers: ["'  cityu cs1302  '"],
    explanation: "Strings are immutable! s.strip().upper() returns a new string, which is discarded because it wasn't assigned back to `s`."
  },
  {
    id: "t5_q5",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "File Open Modes",
    promptHtml: `<p>Which mode in <code>open("notes.txt", mode)</code> adds new text to the end of an existing file without erasing its previous content?</p>`,
    options: [
      "<code>'r'</code>",
      "<code>'w'</code>",
      "<code>'a'</code>",
      "<code>'x'</code>"
    ],
    answer: 2,
    explanation: "'a' opens for appending at the end of the file without truncating existing data. ('w' truncates/overwrites.)"
  },
  {
    id: "t5_q6",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Object Aliasing & Equality (is vs ==)",
    promptHtml: `<p>After executing <code>a = [1, 2]; b = a; c = a.copy()</code>, which expressions evaluate to <code>True</code>?</p>`,
    scratchCode: "a = [1, 2]\nb = a\nc = a.copy()\nprint(a == b, a is b, a == c, a is c)",
    options: [
      "<code>a == b</code>",
      "<code>a is b</code>",
      "<code>a == c</code>",
      "<code>a is c</code>"
    ],
    answer: [0, 1, 2],
    explanation: "b is an alias to the exact same list object as a (a is b is True). c is a new copy with equal contents (a == c is True, a is c is False)."
  },
  {
    id: "t5_q7",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Split and Join Strings",
    promptHtml: `<p>What does the following print?</p>
<pre><code>record = "Tai Ming Chan, 12345678"
name = record.split(",")[0].split()
print(f"{name[-1].upper()}, {' '.join(name[:-1])}")</code></pre>`,
    scratchCode: 'record = "Tai Ming Chan, 12345678"\nname = record.split(",")[0].split()\nprint(f"{name[-1].upper()}, {\' \'.join(name[:-1])}")',
    acceptedAnswers: ["CHAN, Tai Ming"],
    explanation: "This is the Lecture 5 name formatting exercise! name becomes ['Tai', 'Ming', 'Chan'], so name[-1].upper() is 'CHAN' and ' '.join(name[:-1]) is 'Tai Ming'."
  },
  {
    id: "t5_q8",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Why Use `with open(...) as f:`",
    promptHtml: `<p>What is the main advantage of opening files using a <code>with open(...) as f:</code> context manager?</p>`,
    options: [
      "It automatically closes the file when the block exits, even if an exception occurs.",
      "It makes the file read-only on the operating system.",
      "It loads the file twice as fast into GPU memory.",
      "It automatically deletes the file after reading."
    ],
    answer: 0,
    explanation: "The `with` statement ensures f.close() is always called cleanly when leaving the indented block."
  },
  {
    id: "t5_q9",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Pandas DataFrame Selection (Lab 5)",
    promptHtml: `<p>In Pandas, if <code>df</code> is a DataFrame, which expression filters rows where column <code>'Score'</code> is at least <code>80</code>?</p>`,
    options: [
      "<code>df[df['Score'] &gt;= 80]</code>",
      "<code>df['Score' &gt;= 80]</code>",
      "<code>df.drop('Score' &lt; 80)</code>",
      "<code>df.iloc['Score' &gt;= 80]</code>"
    ],
    answer: 0,
    explanation: "Boolean indexing in Pandas passes a boolean Series `df['Score'] >= 80` inside `df[...]`."
  },

  // =========================================================
  // TOPIC 6 & LAB 6: Recursion, Decorators & Generators
  // =========================================================
  {
    id: "t6_q1",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "Fibonacci Generator Positional Argument Trap (Lecture 6)",
    promptHtml: `<p>Consider Lecture 6's generator:</p>
<pre><code>def fibonacci_sequence(Fn=0, Fnn=1, stop=None):
    while stop is None or Fn &lt; stop:
        yield Fn
        Fn, Fnn = Fnn, Fnn + Fn</code></pre>
<p>What happens if someone runs <code>for x in fibonacci_sequence(5): print(x)</code> instead of <code>fibonacci_sequence(stop=5)</code>?</p>`,
    scratchCode: "def fibonacci_sequence(Fn=0, Fnn=1, stop=None):\n    while stop is None or Fn < stop:\n        yield Fn\n        Fn, Fnn = Fnn, Fnn + Fn\n\ng = fibonacci_sequence(5)\nprint([next(g) for _ in range(5)])",
    options: [
      "It prints <code>0, 1, 1, 2, 3</code> and stops.",
      "It binds <code>Fn=5</code> and leaves <code>stop=None</code>, producing an infinite sequence starting <code>5, 1, 6, 7, 13...</code>.",
      "It prints <code>5, 5, 5, 5, 5</code>.",
      "It raises a <code>TypeError</code> because <code>stop</code> is required."
    ],
    answer: 1,
    explanation: "Positional argument 5 is bound to the first parameter Fn (not stop!), leaving stop=None. Thus the while loop never terminates and yields 5, 1, 6, 7, 13, ..."
  },
  {
    id: "t6_q2",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Generator Exhaustion",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>g = (x * x for x in range(3))
print(sum(g), sum(g))</code></pre>`,
    scratchCode: "g = (x * x for x in range(3))\nprint(sum(g), sum(g))",
    acceptedAnswers: ["5 0"],
    explanation: "The first sum(g) consumes all yielded items (0 + 1 + 4 = 5). Once exhausted, a generator yields nothing more, so the second sum(g) returns 0!"
  },
  {
    id: "t6_q3",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Decorator Execution & Wrapper Trace",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>def trace(f):
    def wrapper(x):
        print("call", end=" ")
        return f(x) + 1
    return wrapper

@trace
def double(n):
    return n * 2

print(double(3))</code></pre>`,
    scratchCode: 'def trace(f):\n    def wrapper(x):\n        print("call", end=" ")\n        return f(x) + 1\n    return wrapper\n\n@trace\ndef double(n):\n    return n * 2\n\nprint(double(3))',
    acceptedAnswers: ["call 7"],
    explanation: "@trace replaces double with wrapper. Calling double(3) prints 'call ', calls original double(3)=6, adds 1 -> 7, and prints 7."
  },
  {
    id: "t6_q4",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "*args and **kwargs Types",
    promptHtml: `<p>Inside <code>def f(*args, **kwargs):</code>, when called as <code>f(1, 2, a=3)</code>, what are the types of <code>args</code> and <code>kwargs</code> respectively (e.g. <code>list dict</code>)?</p>`,
    scratchCode: "def f(*args, **kwargs):\n    print(type(args).__name__, type(kwargs).__name__)\n\nf(1, 2, a=3)",
    acceptedAnswers: ["tuple dict", "tuple, dict"],
    explanation: "*args collects extra positional arguments into a tuple, and **kwargs collects extra keyword arguments into a dict."
  },
  {
    id: "t6_q5",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Recursion Call Count for Naive Fibonacci",
    promptHtml: `<p>Given:</p>
<pre><code>def fib(n):
    return fib(n-1) + fib(n-2) if n &gt; 1 else n</code></pre>
<p>How many total calls to <code>fib</code> are made when evaluating <code>fib(4)</code> (including the initial call)?</p>`,
    scratchCode: "calls = 0\ndef fib(n):\n    global calls\n    calls += 1\n    return fib(n-1) + fib(n-2) if n > 1 else n\n\nfib(4)\nprint(calls)",
    acceptedAnswers: ["9"],
    explanation: "fib(4) calls fib(3)+fib(2). fib(3) makes 5 calls (3,2,1,0,1) and fib(2) makes 3 calls (2,1,0). Total = 1 + 5 + 3 = 9 calls!"
  },
  {
    id: "t6_q6",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "mcq_multi",
    difficulty: "Midterm",
    points: 1,
    title: "Understanding yield & Generators",
    promptHtml: `<p>Which statements about Python generator functions (functions containing <code>yield</code>) are true?</p>`,
    options: [
      "Calling a generator function immediately executes its entire body and returns a list.",
      "Calling a generator function returns a generator iterator without running the body until <code>next()</code> is called.",
      "When a generator function hits <code>return</code> or reaches the end, it raises <code>StopIteration</code>.",
      "Generators compute values lazily on demand, saving memory compared to building a full list."
    ],
    answer: [1, 2, 3],
    explanation: "Generator functions return a generator object lazily, pause at each yield, raise StopIteration upon completion, and save memory."
  },
  {
    id: "t6_q7",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "Caching Decorator (lru_cache / Memoization)",
    promptHtml: `<p>Why does applying <code>@functools.lru_cache</code> dramatically speed up recursive <code>fibonacci(40)</code>?</p>`,
    options: [
      "It compiles Python into C machine code automatically.",
      "It stores previously computed return values for given arguments so overlapping subproblems are not recomputed.",
      "It replaces recursion with multi-threading across 40 CPU cores.",
      "It removes the base case of the recursion."
    ],
    answer: 1,
    explanation: "Memoization caches results keyed by arguments, turning exponential O(2^n) overlapping calls into linear O(n) unique subproblems."
  },
  {
    id: "t6_q8",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Stacked Decorators Order",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>def d1(f):
    return lambda x: f(x) + "1"

def d2(f):
    return lambda x: f(x) + "2"

@d1
@d2
def base(s):
    return s

print(base("A"))</code></pre>`,
    scratchCode: 'def d1(f):\n    return lambda x: f(x) + "1"\n\ndef d2(f):\n    return lambda x: f(x) + "2"\n\n@d1\n@d2\ndef base(s):\n    return s\n\nprint(base("A"))',
    acceptedAnswers: ["A21"],
    explanation: "@d1 above @d2 means base = d1(d2(base)). So d2's wrapper runs around base -> 'A2', then d1 appends '1' -> 'A21'."
  },
  {
    id: "t6_q9",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Closure Variable Capture",
    promptHtml: `<p>What does the following closure print?</p>
<pre><code>def make_adder(k):
    return lambda x: x + k

add5 = make_adder(5)
print(add5(10))</code></pre>`,
    scratchCode: "def make_adder(k):\n    return lambda x: x + k\n\nadd5 = make_adder(5)\nprint(add5(10))",
    acceptedAnswers: ["15"],
    explanation: "The returned lambda forms a closure remembering k=5 from make_adder's enclosing scope, so add5(10) returns 15."
  },
  {
    id: "t6_q10",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Euclidean Algorithm Base Case",
    promptHtml: `<p>In the recursive Euclidean algorithm <code>gcd(a, b) = a</code> if <code>b = 0</code> else <code>gcd(b, a % b)</code>, what does <code>gcd(48, 18)</code> return?</p>`,
    acceptedAnswers: null,
    options: [
      "<code>6</code>",
      "<code>12</code>",
      "<code>18</code>",
      "<code>2</code>"
    ],
    answer: 0,
    explanation: "gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> 6."
  },

  // =========================================================
  // TOPIC 7 & LAB 7: Sequences, Slicing, Mutability & Cipher
  // =========================================================
  {
    id: "t7_q1",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Singleton Tuple Syntax",
    promptHtml: `<p>Which expression creates a <code>tuple</code> containing the single integer <code>1</code>?</p>`,
    options: [
      "<code>(1)</code>",
      "<code>(1,)</code>",
      "<code>[1,]</code>",
      "<code>tuple(1)</code>"
    ],
    answer: 1,
    explanation: "(1) is just integer 1 in grouping parentheses; a trailing comma (1,) is required for a 1-element tuple. tuple(1) raises TypeError because 1 is not iterable."
  },
  {
    id: "t7_q2",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "List Repetition Shallow Reference Trap",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>grid = [[]] * 3
grid[0].append(9)
print(grid)</code></pre>`,
    scratchCode: "grid = [[]] * 3\ngrid[0].append(9)\nprint(grid)",
    acceptedAnswers: ["[[9], [9], [9]]"],
    explanation: "[[]] * 3 creates a list of 3 references to the SAME inner list object! Mutating grid[0] affects all 3 slots."
  },
  {
    id: "t7_q3",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Negative Step Slicing",
    promptHtml: `<p>What does <code>"CS1302"[4:1:-1]</code> evaluate to (include quotes or just characters)?</p>`,
    scratchCode: 'print("CS1302"[4:1:-1])',
    acceptedAnswers: ["031", "'031'", "\"031\""],
    explanation: "Index 4 is '0', index 3 is '3', index 2 is '1', stopping before index 1 ('S'). Result: '031'."
  },
  {
    id: "t7_q4",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "list.sort() vs sorted()",
    promptHtml: `<p>What does the code below print?</p>
<pre><code>nums = [3, 1, 2]
res = nums.sort()
print(res, nums)</code></pre>`,
    scratchCode: "nums = [3, 1, 2]\nres = nums.sort()\nprint(res, nums)",
    options: [
      "<code>[1, 2, 3] [3, 1, 2]</code>",
      "<code>None [1, 2, 3]</code>",
      "<code>[1, 2, 3] [1, 2, 3]</code>",
      "<code>None [3, 1, 2]</code>"
    ],
    answer: 1,
    explanation: "list.sort() sorts the list in-place and returns None. Use sorted(nums) if you want a new sorted list returned."
  },
  {
    id: "t7_q5",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "mcq_multi",
    difficulty: "Exam",
    points: 1,
    title: "Sequence Operations & Mutability",
    promptHtml: `<p>Which statements are true about <code>list</code> and <code>tuple</code> in Python?</p>`,
    options: [
      "A <code>tuple</code> itself cannot have elements appended or reassigned, even if an element inside it is a mutable <code>list</code>.",
      "<code>a += [4]</code> on a list mutates <code>a</code> in-place, whereas <code>a = a + [4]</code> creates a new list object.",
      "Slicing a list with <code>a[:]</code> produces an alias pointing to the exact same list object (<code>a[:] is a</code> is <code>True</code>).",
      "List comprehension <code>[x for x in range(5) if x % 2 == 0]</code> produces <code>[0, 2, 4]</code>."
    ],
    answer: [0, 1, 3],
    explanation: "A, B, and D are true. C is false: a[:] creates a shallow copy of the list, so a[:] is a is False."
  },
  {
    id: "t7_q6",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Slice Assignment",
    promptHtml: `<p>What does the following print?</p>
<pre><code>a = [10, 20, 30, 40, 50]
a[1:4] = [99]
print(a)</code></pre>`,
    scratchCode: "a = [10, 20, 30, 40, 50]\na[1:4] = [99]\nprint(a)",
    acceptedAnswers: ["[10, 99, 50]"],
    explanation: "Slice assignment replaces elements at indices 1, 2, 3 (20, 30, 40) with [99], leaving [10, 99, 50]."
  },
  {
    id: "t7_q7",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Unpacking with Star Operator",
    promptHtml: `<p>What does this code print?</p>
<pre><code>first, *mid, last = [1, 2, 3, 4, 5]
print(mid)</code></pre>`,
    scratchCode: "first, *mid, last = [1, 2, 3, 4, 5]\nprint(mid)",
    acceptedAnswers: ["[2, 3, 4]"],
    explanation: "Extended iterable unpacking assigns first=1, last=5, and collects the remaining middle items into a list mid=[2, 3, 4]."
  },
  {
    id: "t7_q8",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Caesar Cipher Wrap-Around (Lab 7)",
    promptHtml: `<p>Using Lab 7's Caesar cipher shifting uppercase letters forward by <code>3</code> (modulo 26), what ciphertext character does <code>'Y'</code> become?</p>`,
    scratchCode: "print(chr((ord('Y') - ord('A') + 3) % 26 + ord('A')))",
    acceptedAnswers: ["B", "'B'", "\"B\""],
    explanation: "'Y' is index 24. (24 + 3) % 26 = 1, which corresponds to 'B'."
  },
  {
    id: "t7_q9",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "any() and all() Short-Circuiting",
    promptHtml: `<p>What does <code>any(x % 2 == 0 for x in [1, 3, 5])</code> and <code>all([])</code> return respectively?</p>`,
    scratchCode: "print(any(x % 2 == 0 for x in [1, 3, 5]), all([]))",
    options: [
      "<code>False</code> and <code>False</code>",
      "<code>False</code> and <code>True</code>",
      "<code>True</code> and <code>True</code>",
      "<code>True</code> and <code>False</code>"
    ],
    answer: 1,
    explanation: "No element in [1, 3, 5] is even so any(...) is False. all([]) is vacuously True (there is no falsy item in an empty iterable)."
  },
  {
    id: "t7_q10",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Nested List Comprehension Order",
    promptHtml: `<p>What does the following expression evaluate to?</p>
<pre><code>[i + j for i in (10, 20) for j in (1, 2)]</code></pre>`,
    scratchCode: "print([i + j for i in (10, 20) for j in (1, 2)])",
    acceptedAnswers: ["[11, 12, 21, 22]"],
    explanation: "The outer loop `for i in (10, 20)` comes first, and for each i, `for j in (1, 2)` runs: 10+1, 10+2, 20+1, 20+2 -> [11, 12, 21, 22]."
  },

  // =========================================================
  // TOPIC 8 & LAB 8: Dictionaries, Sets, Hashability & Entropy
  // =========================================================
  {
    id: "t8_q1",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "mcq_single",
    difficulty: "Foundation",
    points: 1,
    title: "Empty Set vs Empty Dict",
    promptHtml: `<p>What is the type of <code>{}</code> in Python, and how do you create an empty set?</p>`,
    options: [
      "<code>{}</code> is a <code>set</code>; use <code>dict()</code> for an empty dict.",
      "<code>{}</code> is a <code>dict</code>; use <code>set()</code> for an empty set.",
      "<code>{}</code> is a <code>frozenset</code>; use <code>{None}</code> for an empty set.",
      "Both <code>{}</code> and <code>set()</code> create empty dictionaries."
    ],
    answer: 1,
    explanation: "{} always creates an empty dict. An empty set must be created with set()."
  },
  {
    id: "t8_q2",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "mcq_multi",
    difficulty: "Exam",
    points: 1,
    title: "Hashability & Dictionary Keys (Lecture 8)",
    promptHtml: `<p>Which objects below are <strong>hashable</strong> and can therefore be used as keys in a Python <code>dict</code> or elements of a <code>set</code>?</p>`,
    scratchCode: "for obj in [(1, 2), (1, [2]), frozenset([1, 2]), {1, 2}]:\n    try:\n        print(obj, '->', hash(obj))\n    except TypeError as e:\n        print(obj, '-> UNHASHABLE:', e)",
    options: [
      "<code>(1, 2)</code>",
      "<code>(1, [2])</code>",
      "<code>frozenset([1, 2])</code>",
      "<code>{1, 2}</code>"
    ],
    answer: [0, 2],
    explanation: "An immutable tuple containing only hashable items like (1, 2) and a frozenset are hashable. (1, [2]) is immutable as a tuple, yet UNHASHABLE because it contains a mutable list [2]! Regular sets {1, 2} are mutable and unhashable."
  },
  {
    id: "t8_q3",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Dictionary Unpacking Precedence",
    promptHtml: `<p>What does <code>{**{'a': 1, 'b': 2}, **{'b': 9, 'c': 3}}['b']</code> evaluate to?</p>`,
    scratchCode: "d = {**{'a': 1, 'b': 2}, **{'b': 9, 'c': 3}}\nprint(d['b'])",
    acceptedAnswers: ["9"],
    explanation: "When unpacking dictionaries, later keys overwrite earlier keys if they collide, so 'b' becomes 9."
  },
  {
    id: "t8_q4",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "dict.fromkeys Mutable Default Trap",
    promptHtml: `<p>What does the following print?</p>
<pre><code>d = dict.fromkeys(['a', 'b'], [])
d['a'].append(1)
print(d['b'])</code></pre>`,
    scratchCode: "d = dict.fromkeys(['a', 'b'], [])\nd['a'].append(1)\nprint(d['b'])",
    acceptedAnswers: ["[1]"],
    explanation: "dict.fromkeys shares the exact same default list object [] across all keys! Mutating d['a'] also mutates d['b']."
  },
  {
    id: "t8_q5",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "Why id() Cannot Be Used as Hash (Lecture 8)",
    promptHtml: `<p>In Lecture 8, why can't Python simply use <code>id(x)</code> as <code>hash(x)</code> for all hashable objects?</p>`,
    options: [
      "Because <code>id(x)</code> returns a string, not an integer.",
      "Because equal objects (<code>a == b</code>, e.g. <code>1 == 1.0</code>) may have different <code>id</code>s, violating the requirement that <code>a == b</code> implies <code>hash(a) == hash(b)</code>.",
      "Because <code>id(x)</code> changes every time an integer is read.",
      "Because <code>id(x)</code> only works on lists."
    ],
    answer: 1,
    explanation: "Hash tables require that if a == b then hash(a) == hash(b). For instance, 1 == 1.0 == True have different memory addresses (ids) but must share the same hash."
  },
  {
    id: "t8_q6",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Set Symmetric Difference",
    promptHtml: `<p>What does <code>sorted({1, 2, 3} ^ {2, 3, 4})</code> evaluate to?</p>`,
    scratchCode: "print(sorted({1, 2, 3} ^ {2, 3, 4}))",
    acceptedAnswers: ["[1, 4]"],
    explanation: "The ^ operator computes symmetric difference (elements in either set, but not both): {1, 4}. Sorted as a list: [1, 4]."
  },
  {
    id: "t8_q7",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Equal Keys with Different Types in dict",
    promptHtml: `<p>What is <code>len({1: 'int', 1.0: 'float', True: 'bool'})</code>?</p>`,
    scratchCode: "d = {1: 'int', 1.0: 'float', True: 'bool'}\nprint(len(d), d)",
    options: [
      "<code>3</code>",
      "<code>2</code>",
      "<code>1</code>",
      "Raises <code>KeyError</code>"
    ],
    answer: 2,
    explanation: "Because 1 == 1.0 == True and they share the same hash, Python treats them as the SAME dictionary key, overwriting its value to 'bool'. Length is 1!"
  },
  {
    id: "t8_q8",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Information Entropy of a Fair Coin (Lab 8)",
    promptHtml: `<p>In Lab 8 Information Theory, Shannon entropy in bits is <code>H(X) = -Σ p(x) log<sub>2</sub> p(x)</code>. For a fair 4-sided die where each outcome has probability <code>1/4</code>, what is <code>H(X)</code> in bits?</p>`,
    acceptedAnswers: ["2", "2.0"],
    explanation: "H(X) = -4 * (1/4 * log2(1/4)) = -(1 * -2) = 2 bits."
  },
  {
    id: "t8_q9",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "dict.get() vs KeyError",
    promptHtml: `<p>Given <code>d = {'a': 1}</code>, what does <code>d.get('b', 0)</code> return?</p>`,
    options: [
      "Raises <code>KeyError</code>",
      "<code>None</code>",
      "<code>0</code>",
      "<code>'b'</code>"
    ],
    answer: 2,
    explanation: "d.get(key, default) returns default (0) without raising KeyError when key is absent."
  },

  // =========================================================
  // TOPIC 9 & LAB 9: Monte Carlo, NumPy & Linear Algebra
  // =========================================================
  {
    id: "t9_q1",
    topic: 9,
    topicLabel: "Topic 9 · Monte Carlo & NumPy",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Monte Carlo Approximation of Pi",
    promptHtml: `<p>In Lecture 9, uniform random points <code>(x, y)</code> are sampled in the unit square <code>[0, 1) × [0, 1)</code>. If fraction <code>p</code> of points satisfy <code>x<sup>2</sup> + y<sup>2</sup> &lt; 1</code>, what estimates <code>π</code>?</p>`,
    options: [
      "<code>p</code>",
      "<code>2 * p</code>",
      "<code>4 * p</code>",
      "<code>p / 4</code>"
    ],
    answer: 2,
    explanation: "The quarter unit circle inside [0,1]^2 has area pi/4, while the square has area 1. Thus p ≈ pi/4, so pi ≈ 4 * p."
  },
  {
    id: "t9_q2",
    topic: 9,
    topicLabel: "Topic 9 · Monte Carlo & NumPy",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Monty Hall Switching Strategy (Lab 9)",
    promptHtml: `<p>In Lab 9's Monty Hall simulation (3 doors: 1 car, 2 goats; host opens a goat door after your first pick), what is the probability of winning if you <strong>always switch</strong>?</p>`,
    options: [
      "<code>1/3</code>",
      "<code>1/2</code>",
      "<code>2/3</code>",
      "<code>3/4</code>"
    ],
    answer: 2,
    explanation: "You win by switching whenever your initial pick was a goat, which happens with probability 2/3."
  },
  {
    id: "t9_q3",
    topic: 9,
    topicLabel: "Topic 9 · Monte Carlo & NumPy",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "NumPy Homogeneous vs Object Arrays",
    promptHtml: `<p>What happens when you create <code>np.array([0, 1, 'a'])</code> without specifying <code>dtype</code>?</p>`,
    options: [
      "NumPy raises a <code>TypeError</code>.",
      "NumPy upcasts all elements to strings (Unicode dtype, e.g. <code>&lt;U21</code>).",
      "NumPy stores integers as <code>int64</code> and <code>'a'</code> as <code>NaN</code>.",
      "NumPy converts <code>'a'</code> to its ASCII code <code>97</code>."
    ],
    answer: 1,
    explanation: "Standard NumPy arrays are homogeneous. Mixing ints and strings causes NumPy to upcast everything to a string dtype unless dtype=object is explicitly passed."
  },
  {
    id: "t9_q4",
    topic: 9,
    topicLabel: "Topic 9 · Monte Carlo & NumPy",
    type: "mcq_single",
    difficulty: "Midterm",
    points: 1,
    title: "Elementwise (*) vs Matrix Multiplication (@)",
    promptHtml: `<p>If <code>A</code> and <code>B</code> are 2×2 NumPy arrays, what is the difference between <code>A * B</code> and <code>A @ B</code>?</p>`,
    options: [
      "Both perform matrix multiplication.",
      "<code>A * B</code> performs elementwise multiplication, while <code>A @ B</code> performs matrix multiplication.",
      "<code>A @ B</code> performs elementwise multiplication, while <code>A * B</code> performs dot product.",
      "<code>@</code> is only valid for decorators and raises a SyntaxError on arrays."
    ],
    answer: 1,
    explanation: "In NumPy, * is elementwise (Hadamard) multiplication, whereas @ (PEP 465) performs matrix multiplication."
  },
  {
    id: "t9_q5",
    topic: 9,
    topicLabel: "Topic 9 · Monte Carlo & NumPy",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "Iterating Over a 2D NumPy Array",
    promptHtml: `<p>In Lecture 9, if <code>arr</code> is a 2D NumPy array of shape <code>(3, 4)</code>, what does <code>for x in arr:</code> iterate over?</p>`,
    options: [
      "Each of the 12 scalar elements one by one",
      "Each of the 3 rows (1D arrays of length 4)",
      "Each of the 4 columns (1D arrays of length 3)",
      "Only the diagonal elements"
    ],
    answer: 1,
    explanation: "Iterating directly over a multi-dimensional NumPy array iterates over its first axis (rows). Use `arr.flat` or `np.nditer(arr)` to iterate element-by-element."
  },
  {
    id: "t9_q6",
    topic: 9,
    topicLabel: "Topic 9 · Monte Carlo & NumPy",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "NumPy Universal Function Axis",
    promptHtml: `<p>In <code>(pts ** 2).sum(axis=-1)</code> where <code>pts</code> has shape <code>(1000, 2)</code>, what is the shape of the resulting array?</p>`,
    options: [
      "<code>(2,)</code>",
      "<code>(1000,)</code>",
      "<code>(1000, 2)</code>",
      "A single scalar float"
    ],
    answer: 1,
    explanation: "axis=-1 refers to the last axis (the 2 coordinates x, y of each point), summing x^2 + y^2 for each of the 1000 points to produce shape (1000,)."
  },

  // =========================================================
  // ADDITIONAL CONCEPTUAL & TRACING QUESTIONS (CS1302 Depth)
  // =========================================================
  {
    id: "extra_q1",
    topic: 2,
    topicLabel: "Topic 2 · Expressions & Variables",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Integer Division & String Concatenation",
    promptHtml: `<p>What does the following print?</p>
<pre><code>a = "10"
b = "2"
print(int(a + b) // 3)</code></pre>`,
    scratchCode: 'a = "10"\nb = "2"\nprint(int(a + b) // 3)',
    acceptedAnswers: ["34"],
    explanation: "a + b concatenates strings '10' + '2' -> '102'. int('102') is 102, and 102 // 3 = 34."
  },
  {
    id: "extra_q2",
    topic: 3,
    topicLabel: "Topic 3 · Conditionals & Loops",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Break Only Exits Innermost Loop",
    promptHtml: `<p>What does the following nested loop print?</p>
<pre><code>out = ""
for i in range(3):
    for j in range(3):
        if j == 1:
            break
        out += f"{i}{j}"
print(out)</code></pre>`,
    scratchCode: 'out = ""\nfor i in range(3):\n    for j in range(3):\n        if j == 1:\n            break\n        out += f"{i}{j}"\nprint(out)',
    acceptedAnswers: ["001020"],
    explanation: "`break` only exits the inner `j` loop when j==1, so for each i in 0, 1, 2 only j=0 is appended: '001020'."
  },
  {
    id: "extra_q3",
    topic: 4,
    topicLabel: "Topic 4 · Functions & Scope",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Mutable Default Argument Gotcha",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>def append_one(lst=[]):
    lst.append(1)
    return lst

print(append_one(), append_one())</code></pre>`,
    scratchCode: "def append_one(lst=[]):\n    lst.append(1)\n    return lst\n\nprint(append_one(), append_one())",
    acceptedAnswers: ["[1, 1] [1, 1]"],
    explanation: "Default list [] is created ONCE when `def` executes, and both calls mutate and return the SAME list object, which ends up as [1, 1] before print evaluates!"
  },
  {
    id: "extra_q4",
    topic: 5,
    topicLabel: "Topic 5 · Objects, Strings & Files",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "Small Integer Interning vs List Identity",
    promptHtml: `<p>What does the following print?</p>
<pre><code>x = [1, 2]
y = [1, 2]
print(x == y, x is y)</code></pre>`,
    scratchCode: "x = [1, 2]\ny = [1, 2]\nprint(x == y, x is y)",
    acceptedAnswers: ["True False"],
    explanation: "Two separate list literals create two distinct list objects in memory (x is y is False) that hold equal elements (x == y is True)."
  },
  {
    id: "extra_q5",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "enumerate() Output",
    promptHtml: `<p>What does the following code print?</p>
<pre><code>res = [f"{i}:{c}" for i, c in enumerate("PY", start=1)]
print(" ".join(res))</code></pre>`,
    scratchCode: 'res = [f"{i}:{c}" for i, c in enumerate("PY", start=1)]\nprint(" ".join(res))',
    acceptedAnswers: ["1:P 2:Y"],
    explanation: "enumerate('PY', start=1) yields (1, 'P') and (2, 'Y'), producing '1:P 2:Y'."
  },
  {
    id: "extra_q6",
    topic: 8,
    topicLabel: "Topic 8 · Dicts, Sets & Hashability",
    type: "mcq_single",
    difficulty: "Exam",
    points: 1,
    title: "Modifying Dict Keys During Iteration",
    promptHtml: `<p>What happens if you run <code>for k in d: if d[k] == 0: del d[k]</code> directly on a dictionary <code>d = {'a': 0, 'b': 1}</code>?</p>`,
    scratchCode: "d = {'a': 0, 'b': 1}\nfor k in d:\n    if d[k] == 0:\n        del d[k]",
    options: [
      "It silently deletes <code>'a'</code> and finishes cleanly.",
      "It raises <code>RuntimeError: dictionary changed size during iteration</code>.",
      "It raises <code>KeyError</code>.",
      "It deletes all keys in <code>d</code>."
    ],
    answer: 1,
    explanation: "Python forbids changing a dictionary's size while iterating over it directly. Iterate over `list(d.keys())` instead."
  },
  {
    id: "extra_q7",
    topic: 6,
    topicLabel: "Topic 6 · Recursion, Decorators & Generators",
    type: "text",
    difficulty: "Exam",
    points: 1,
    title: "Recursion Trace",
    promptHtml: `<p>What does the following recursive function print?</p>
<pre><code>def mystery(n):
    if n == 0:
        return ""
    return mystery(n // 2) + str(n % 2)

print(mystery(10))</code></pre>`,
    scratchCode: 'def mystery(n):\n    if n == 0:\n        return ""\n    return mystery(n // 2) + str(n % 2)\n\nprint(mystery(10))',
    acceptedAnswers: ["1010"],
    explanation: "mystery(10) -> mystery(5)+'0' -> mystery(2)+'1'+'0' -> mystery(1)+'0'+'1'+'0' -> '1010'."
  },
  {
    id: "extra_q8",
    topic: 7,
    topicLabel: "Topic 7 · Sequences & Slicing",
    type: "text",
    difficulty: "Midterm",
    points: 1,
    title: "zip() Unequal Lengths",
    promptHtml: `<p>What does <code>list(zip([1, 2, 3], ['a', 'b']))</code> evaluate to?</p>`,
    scratchCode: "print(list(zip([1, 2, 3], ['a', 'b'])))",
    acceptedAnswers: ["[(1, 'a'), (2, 'b')]"],
    explanation: "zip() stops as soon as the shortest input iterable is exhausted, yielding [(1, 'a'), (2, 'b')]."
  },

  // =========================================================
  // CODING DRILLS (From LectureX/Review.ipynb & Labs)
  // Tested live via Pyodide assert suites!
  // =========================================================
  {
    id: "code_q1",
    topic: 8,
    topicLabel: "Coding Drill · Dictionaries",
    type: "code",
    difficulty: "Exam",
    points: 1,
    title: "Concatenate Two Dicts with Precedence (LectureX)",
    promptHtml: `<p>Define a function <code>concat_two_dicts(a, b)</code> that accepts two dictionaries <code>a</code> and <code>b</code> and returns a <strong>new</strong> dictionary containing all items in <code>a</code> plus items from <code>b</code> whose keys are not in <code>a</code>. Do <strong>not</strong> mutate <code>a</code> or <code>b</code>.</p>`,
    starterCode: `def concat_two_dicts(a, b):
    # YOUR CODE HERE
    pass`,
    testCode: `a = {"x": 10, "z": 30}
b = {"y": 20, "z": 40}
a_copy, b_copy = a.copy(), b.copy()
assert concat_two_dicts(a, b) == {"x": 10, "z": 30, "y": 20}, "Precedence should go to a"
assert concat_two_dicts(b, a) == {"x": 10, "z": 40, "y": 20}, "Precedence should go to first arg"
assert a == a_copy and b == b_copy, "Inputs must not be mutated"
assert concat_two_dicts({}, {"k": 1}) == {"k": 1}`,
    sampleSolution: `def concat_two_dicts(a, b):
    return {**b, **a}`,
    explanation: "Using `{**b, **a}` unpacks `b` first and then `a`, so colliding keys keep `a`'s values and neither `a` nor `b` is mutated."
  },
  {
    id: "code_q2",
    topic: 8,
    topicLabel: "Coding Drill · Dictionaries",
    type: "code",
    difficulty: "Midterm",
    points: 1,
    title: "Count Characters (LectureX)",
    promptHtml: `<p>Define a function <code>count_characters(string)</code> that accepts a <code>str</code> and returns a dictionary mapping each character to its occurrence count.</p>`,
    starterCode: `def count_characters(string):
    # YOUR CODE HERE
    pass`,
    testCode: `assert count_characters("abcbabc") == {"a": 2, "b": 3, "c": 2}
assert count_characters("") == {}
assert count_characters("ab43cb324abc") == {"2": 1, "3": 2, "4": 2, "a": 2, "b": 3, "c": 2}`,
    sampleSolution: `def count_characters(string):
    counts = {}
    for ch in string:
        counts[ch] = counts.get(ch, 0) + 1
    return counts`,
    explanation: "`counts.get(ch, 0) + 1` cleanly initializes missing keys to 0 and increments existing counts."
  },
  {
    id: "code_q3",
    topic: 8,
    topicLabel: "Coding Drill · Sets & Loops",
    type: "code",
    difficulty: "Exam",
    points: 1,
    title: "Count Non-Fibonacci Numbers (LectureX)",
    promptHtml: `<p>Define a function <code>count_non_fibs(container)</code> that accepts a container of numbers and returns how many items in it are <strong>not</strong> Fibonacci numbers (0, 1, 1, 2, 3, 5, 8, ...).</p>`,
    starterCode: `def count_non_fibs(container):
    # YOUR CODE HERE
    pass`,
    testCode: `assert count_non_fibs([0, 1, 2, 3, 5, 8]) == 0
assert count_non_fibs({13, 144, 99, 76, 1000}) == 3
assert count_non_fibs({5, 8, 13, 21, 34, 100}) == 1
assert count_non_fibs({0.1, 0}) == 1
assert count_non_fibs([]) == 0`,
    sampleSolution: `def count_non_fibs(container):
    if not container:
        return 0
    limit = max(container)
    fibs = {0, 1}
    a, b = 0, 1
    while b <= limit:
        a, b = b, a + b
        fibs.add(b)
    return sum(1 for x in container if x not in fibs)`,
    explanation: "Generate Fibonacci numbers up to max(container) into a set, then count items not in that set."
  },
  {
    id: "code_q4",
    topic: 8,
    topicLabel: "Coding Drill · Dictionaries",
    type: "code",
    difficulty: "Midterm",
    points: 1,
    title: "Calculate Total Salaries (LectureX)",
    promptHtml: `<p>Given <code>salary_dict</code> mapping employee IDs to dicts with <code>'salary'</code> and <code>'working_time'</code>, define <code>calculate_total(salary_dict)</code> returning a dict mapping each employee ID to <code>salary * working_time</code>.</p>`,
    starterCode: `def calculate_total(salary_dict):
    # YOUR CODE HERE
    pass`,
    testCode: `s = {
    'emp1': {'name': 'John', 'salary': 15000, 'working_time': 20},
    'emp2': {'name': 'Tom', 'salary': 16000, 'working_time': 13},
    'emp3': {'name': 'Jack', 'salary': 15500, 'working_time': 15},
}
assert calculate_total(s) == {'emp1': 300000, 'emp2': 208000, 'emp3': 232500}
assert calculate_total({}) == {}`,
    sampleSolution: `def calculate_total(salary_dict):
    return {k: v['salary'] * v['working_time'] for k, v in salary_dict.items()}`,
    explanation: "A single dictionary comprehension over salary_dict.items() computes each employee's total salary cleanly."
  },
  {
    id: "code_q5",
    topic: 8,
    topicLabel: "Coding Drill · Dictionaries",
    type: "code",
    difficulty: "Exam",
    points: 1,
    title: "Delete Items with Value 0 In-Place (LectureX)",
    promptHtml: `<p>Define <code>zeros_removed(d)</code> that mutates dictionary <code>d</code> in-place to remove all keys whose value equals <code>0</code> (careful not to mutate while iterating over <code>d</code> directly!).</p>`,
    starterCode: `def zeros_removed(d):
    # YOUR CODE HERE
    pass`,
    testCode: `d = {'a': 0, 'b': 1, 'c': 0, 'd': 2}
zeros_removed(d)
assert d == {'b': 1, 'd': 2}
d2 = {'x': 0}
zeros_removed(d2)
assert d2 == {}`,
    sampleSolution: `def zeros_removed(d):
    for k in [k for k, v in d.items() if v == 0]:
        del d[k]`,
    explanation: "Collect keys to delete in a separate list first (e.g. list comprehension), then delete them so you don't trigger RuntimeError."
  },
  {
    id: "code_q6",
    topic: 8,
    topicLabel: "Coding Drill · Dictionaries & Sets",
    type: "code",
    difficulty: "Midterm",
    points: 1,
    title: "Get Keys by Value (LectureX)",
    promptHtml: `<p>Define <code>get_keys_by_value(d, value)</code> that accepts a dictionary <code>d</code> and returns a <code>set</code> of all keys in <code>d</code> whose associated value equals <code>value</code>.</p>`,
    starterCode: `def get_keys_by_value(d, value):
    # YOUR CODE HERE
    pass`,
    testCode: `d = {'a': 1, 'b': 2, 'c': 1, 'd': 3}
assert get_keys_by_value(d, 1) == {'a', 'c'}
assert get_keys_by_value(d, 99) == set()`,
    sampleSolution: `def get_keys_by_value(d, value):
    return {k for k, v in d.items() if v == value}`,
    explanation: "A set comprehension `{k for k, v in d.items() if v == value}` filters matching keys directly into a set."
  },
  {
    id: "code_q7",
    topic: 5,
    topicLabel: "Coding Drill · Strings & Dicts",
    type: "code",
    difficulty: "Midterm",
    points: 1,
    title: "Count Letters and Digits (LectureX)",
    promptHtml: `<p>Define <code>count_letters_and_digits(string)</code> returning a dict <code>{'LETTERS': ..., 'DIGITS': ...}</code> counting ASCII/Unicode letters (<code>isalpha()</code>) and digits (<code>isdigit()</code>).</p>`,
    starterCode: `def count_letters_and_digits(string):
    # YOUR CODE HERE
    pass`,
    testCode: `assert count_letters_and_digits("hello world! 123") == {"LETTERS": 10, "DIGITS": 3}
assert count_letters_and_digits("CS1302") == {"LETTERS": 2, "DIGITS": 4}
assert count_letters_and_digits("!@#") == {"LETTERS": 0, "DIGITS": 0}`,
    sampleSolution: `def count_letters_and_digits(string):
    letters = sum(1 for c in string if c.isalpha())
    digits = sum(1 for c in string if c.isdigit())
    return {"LETTERS": letters, "DIGITS": digits}`,
    explanation: "Use str.isalpha() and str.isdigit() on each character in the string."
  },
  {
    id: "code_q8",
    topic: 6,
    topicLabel: "Coding Drill · Recursion",
    type: "code",
    difficulty: "Midterm",
    points: 1,
    title: "Euclidean GCD Function (Lecture 6)",
    promptHtml: `<p>Define <code>gcd(a, b)</code> returning the greatest common divisor of non-negative integers <code>a</code> and <code>b</code> using the Euclidean algorithm.</p>`,
    starterCode: `def gcd(a, b):
    # YOUR CODE HERE
    pass`,
    testCode: `assert gcd(48, 18) == 6
assert gcd(17, 5) == 1
assert gcd(0, 7) == 7
assert gcd(24, 0) == 24`,
    sampleSolution: `def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)`,
    explanation: "Base case: when b == 0, return a. Recursive step: return gcd(b, a % b)."
  },
  {
    id: "code_q9",
    topic: 7,
    topicLabel: "Coding Drill · Strings & Cipher",
    type: "code",
    difficulty: "Exam",
    points: 1,
    title: "Caesar Cipher Encrypt (Lab 7)",
    promptHtml: `<p>Define <code>caesar_encrypt(text, shift)</code> that shifts ASCII letters (<code>A-Z</code> and <code>a-z</code>) forward by <code>shift</code> positions (wrapping around Z->A / z->a) while leaving non-letter characters unchanged.</p>`,
    starterCode: `def caesar_encrypt(text, shift):
    # YOUR CODE HERE
    pass`,
    testCode: `assert caesar_encrypt("Hello, CS1302!", 3) == "Khoor, FV1302!"
assert caesar_encrypt("xyzXYZ", 3) == "abcABC"
assert caesar_encrypt("ABC", -1) == "ZAB"`,
    sampleSolution: `def caesar_encrypt(text, shift):
    out = []
    for ch in text:
        if 'A' <= ch <= 'Z':
            out.append(chr((ord(ch) - ord('A') + shift) % 26 + ord('A')))
        elif 'a' <= ch <= 'z':
            out.append(chr((ord(ch) - ord('a') + shift) % 26 + ord('a')))
        else:
            out.append(ch)
    return "".join(out)`,
    explanation: "Shift relative to ord('A') or ord('a') modulo 26, then convert back with chr()."
  },
  {
    id: "code_q10",
    topic: 7,
    topicLabel: "Coding Drill · Sequences & Merging",
    type: "code",
    difficulty: "Exam",
    points: 1,
    title: "Merge Two Sorted Sequences (LectureX)",
    promptHtml: `<p>Without using <code>sort()</code> or <code>sorted()</code>, define <code>merge(left, right)</code> that takes two sorted sequences and returns a single sorted <code>list</code> containing all elements.</p>`,
    starterCode: `def merge(left, right):
    # YOUR CODE HERE
    pass`,
    testCode: `assert merge([1, 4, 6], [2, 3, 5, 8]) == [1, 2, 3, 4, 5, 6, 8]
assert merge([], [1, 2]) == [1, 2]
assert merge((1, 3), (2, 3, 4)) == [1, 2, 3, 3, 4]`,
    sampleSolution: `def merge(left, right):
    res = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i])
            i += 1
        else:
            res.append(right[j])
            j += 1
    res.extend(left[i:])
    res.extend(right[j:])
    return res`,
    explanation: "Two-pointer merge compares left[i] and right[j], appends the smaller item, then extends with whichever tail remains."
  }
];
