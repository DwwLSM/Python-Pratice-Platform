// Practice Decks & Mock Exams for CS1302
export const CS1302_DECKS = [
  // Mock Exams (Past Papers 23A & 24A + New 25A + Topic E-Quiz Simulations)
  {
    id: "mock-exam-23a",
    category: "exam",
    badge: "Past Mock Exam · 23A",
    title: "CS1302 Mock Exam (23A) — 12 CodeRunner Problems",
    description: "Official CS1302A Mock Exam (23A, 100 marks): Manning's velocity, Laplace, logsumexp, Chebyshev, lattice sets, Moser–de Bruijn, 2-grams, reordering & recursive call counter.",
    timeLimitMinutes: 90,
    questionIds: [
      "m23a_q1", "m23a_q2", "m23a_q3", "m23a_q4",
      "m23a_q5", "m23a_q6", "m23a_q7", "m23a_q8",
      "m23a_q9", "m23a_q10", "m23a_q11", "m23a_q12"
    ]
  },
  {
    id: "mock-exam-24a",
    category: "exam",
    badge: "Past Mock Exam · 24A",
    title: "CS1302 Mock Exam (24A) — 12 CodeRunner Problems",
    description: "Official CS1302A Mock Exam (24A, 100 marks): accuracy, cone volume, ellipsoid closure, quadrant, parity bit, Cauchy–Schwarz, Hot/Cold, LCG, product, encode, Goldbach & to_generator.",
    timeLimitMinutes: 90,
    questionIds: [
      "m24a_q1", "m24a_q2", "m24a_q3", "m24a_q4",
      "m24a_q5", "m24a_q6", "m24a_q7", "m24a_q8",
      "m24a_q9", "m24a_q10", "m24a_q11", "m24a_q12"
    ]
  },
  {
    id: "mock-exam-25a",
    category: "exam",
    badge: "New Practice Exam · 25A",
    title: "CS1302 Mock Exam Practice Set (25A) — 12 New Problems",
    description: "12 freshly generated CS1302 CodeRunner exam problems (100 marks) modeled on 23A & 24A: sigmoid, Gaussian PDF, Hamming distance, softmax, cosine similarity, set partition, Collatz, inverted index & limit_calls.",
    timeLimitMinutes: 90,
    questionIds: [
      "m25a_q1", "m25a_q2", "m25a_q3", "m25a_q4",
      "m25a_q5", "m25a_q6", "m25a_q7", "m25a_q8",
      "m25a_q9", "m25a_q10", "m25a_q11", "m25a_q12"
    ]
  },
  {
    id: "mock-midterm",
    category: "exam",
    badge: "Mock Midterm E-Quiz",
    title: "Mock Midterm Simulation (Topics 1–4)",
    description: "Timed 60-minute E-Quiz simulation covering Architecture & Binary, Expressions, Conditionals & Loops, and Functions.",
    timeLimitMinutes: 60,
    questionIds: [
      "t1_q2", "t1_q3", "t1_q4", "t1_q8",
      "t2_q1", "t2_q2", "t2_q3", "t2_q5", "t2_q6", "t2_q7", "t2_q8", "extra_q1",
      "t3_q1", "t3_q2", "t3_q3", "t3_q4", "t3_q9", "extra_q2",
      "t4_q1", "t4_q2", "t4_q3", "extra_q3"
    ]
  },
  {
    id: "mock-final",
    category: "exam",
    badge: "Mock Final Exam",
    title: "Comprehensive Final Exam Simulation (Topics 1–9)",
    description: "Full 90-minute exam prep covering all CS1302 lectures and labs, including Objects, Generators, Decorators, Sequences, Dicts/Sets & NumPy.",
    timeLimitMinutes: 90,
    questionIds: [
      "t1_q3", "t2_q1", "t2_q3", "t2_q8",
      "t3_q1", "t3_q2", "t3_q4", "t3_q7",
      "t4_q2", "t4_q5", "extra_q3",
      "t5_q1", "t5_q2", "t5_q3", "t5_q6",
      "t6_q1", "t6_q2", "t6_q3", "t6_q5", "t6_q8",
      "t7_q2", "t7_q3", "t7_q5", "t7_q8", "extra_q5",
      "t8_q2", "t8_q3", "t8_q4", "t8_q5", "t8_q7",
      "t9_q1", "t9_q3", "t9_q5", "t9_q6"
    ]
  },

  // Topics 1-9 E-Quizzes
  {
    id: "topic-1",
    category: "topic",
    badge: "Topic 1 · Lab 0–1",
    title: "Topic 1: Computer Architecture, Binary & Debugger",
    description: "Binary representation, two's complement, CPU fetch-decode-execute, language generations, and debugging.",
    timeLimitMinutes: 20,
    questionIds: ["t1_q1", "t1_q2", "t1_q3", "t1_q4", "t1_q5", "t1_q6", "t1_q7", "t1_q8"]
  },
  {
    id: "topic-2",
    category: "topic",
    badge: "Topic 2 · Lab 2",
    title: "Topic 2: Values, Variables, Expressions & Formatting",
    description: "Precedence & associativity, floor division/modulo, banker's rounding, floats, f-strings, and input types.",
    timeLimitMinutes: 25,
    questionIds: ["t2_q1", "t2_q2", "t2_q3", "t2_q4", "t2_q5", "t2_q6", "t2_q7", "t2_q8", "t2_q9", "t2_q10", "extra_q1"]
  },
  {
    id: "topic-3",
    category: "topic",
    badge: "Topic 3 · Lab 3a/3b",
    title: "Topic 3: Conditionals, Loops & Base Conversion",
    description: "Short-circuit boolean values, chained comparisons, for/while/else constructs, nested loops, and math.isclose.",
    timeLimitMinutes: 25,
    questionIds: ["t3_q1", "t3_q2", "t3_q3", "t3_q4", "t3_q5", "t3_q6", "t3_q7", "t3_q8", "t3_q9", "t3_q10", "extra_q2"]
  },
  {
    id: "topic-4",
    category: "topic",
    badge: "Topic 4 · Lab 4",
    title: "Topic 4: Functions, Scope & Mastermind",
    description: "Function returns, local vs global UnboundLocalError, keyword args, mutable defaults, random.randint & lambda.",
    timeLimitMinutes: 25,
    questionIds: ["t4_q1", "t4_q2", "t4_q3", "t4_q4", "t4_q5", "t4_q6", "t4_q7", "t4_q8", "extra_q3"]
  },
  {
    id: "topic-5",
    category: "topic",
    badge: "Topic 5 · Lab 5",
    title: "Topic 5: Objects, Strings, Files & Pandas",
    description: "str properties, type/object relationship, operator overloading, file modes, object aliasing (is vs ==) & Pandas.",
    timeLimitMinutes: 25,
    questionIds: ["t5_q1", "t5_q2", "t5_q3", "t5_q4", "t5_q5", "t5_q6", "t5_q7", "t5_q8", "t5_q9", "extra_q4"]
  },
  {
    id: "topic-6",
    category: "topic",
    badge: "Topic 6 · Lab 6",
    title: "Topic 6: Recursion, Decorators & Generators",
    description: "Euclidean GCD, naive vs memoized recursion, closures, *args/**kwargs, decorator stacking & yield exhaustion.",
    timeLimitMinutes: 30,
    questionIds: ["t6_q1", "t6_q2", "t6_q3", "t6_q4", "t6_q5", "t6_q6", "t6_q7", "t6_q8", "t6_q9", "t6_q10", "extra_q7"]
  },
  {
    id: "topic-7",
    category: "topic",
    badge: "Topic 7 · Lab 7",
    title: "Topic 7: Sequences, Slicing, Mutability & Cipher",
    description: "Singleton tuples, shallow list multiplication, negative slicing, sort vs sorted, zip/enumerate & Caesar cipher.",
    timeLimitMinutes: 30,
    questionIds: ["t7_q1", "t7_q2", "t7_q3", "t7_q4", "t7_q5", "t7_q6", "t7_q7", "t7_q8", "t7_q9", "t7_q10", "extra_q5", "extra_q8"]
  },
  {
    id: "topic-8",
    category: "topic",
    badge: "Topic 8 · Lab 8",
    title: "Topic 8: Dictionaries, Sets, Hashability & Entropy",
    description: "Hashability rules, dict.fromkeys trap, unpacking precedence, set operations, equal keys & Shannon entropy.",
    timeLimitMinutes: 25,
    questionIds: ["t8_q1", "t8_q2", "t8_q3", "t8_q4", "t8_q5", "t8_q6", "t8_q7", "t8_q8", "t8_q9", "extra_q6"]
  },
  {
    id: "topic-9",
    category: "topic",
    badge: "Topic 9 · Lab 9",
    title: "Topic 9: Monte Carlo Simulation & NumPy",
    description: "Monte Carlo pi estimation, Monty Hall probability, NumPy dtypes, @ vs *, array iteration & axis reduction.",
    timeLimitMinutes: 20,
    questionIds: ["t9_q1", "t9_q2", "t9_q3", "t9_q4", "t9_q5", "t9_q6"]
  },

  // Coding Drills
  {
    id: "coding-drills",
    category: "coding",
    badge: "Coding Drills · Pyodide",
    title: "LectureX Review & Lab Coding Drills (Live Python Tests)",
    description: "Write real Python functions and click Check to run CS1302 assert unit tests directly in your browser.",
    timeLimitMinutes: 45,
    questionIds: [
      "code_q1", "code_q2", "code_q3", "code_q4", "code_q5",
      "code_q6", "code_q7", "code_q8", "code_q9", "code_q10"
    ]
  }
];
