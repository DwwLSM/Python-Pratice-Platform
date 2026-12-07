# Python Practice Platform

An interactive, user-friendly Python practice platform modeled after CityU's **CS1302 E-Quiz** interface, supporting multiple courses (**CS1302** active now; **DSE-ICT** planned next).

## Features
- **Course Switcher**: Switch between **CS1302 — Introduction to Computer Programming** (active) and **DSE-ICT** (roadmap preview).
- **Authentic CS1302 E-Quiz Interface**:
  - Left question metadata box (`Not yet answered`, `Marked out of 1.00`, `⚑ Flag question`).
  - Light-teal question cards with single-choice, multi-select (`Select one or more:` with partial credit), short output tracing, and live Python coding exercises.
  - Right sticky **Quiz navigation** grid (`i`, `1`, `2`, ...) + **Time left** countdown timer + **Summary of attempt** review table.
- **Practice Mode vs Exam Mode**:
  - **Practice Mode**: Untimed, zero penalty on `Check`, immediate step-by-step explanations.
  - **Exam Mode**: Timed simulation with CS1302 wrong-check penalties (`0.33` per wrong check).
- **Online Python Tutor / Scratchpad**: Built-in browser Python 3 runner powered by Pyodide so students can test code snippets and run `assert` unit tests for coding drills directly in the browser.

## CS1302 Coverage
- **Mock Midterm Simulation (Topics 1–4)** & **Comprehensive Final Exam (Topics 1–9)**
- **Topics 1–9 E-Quizzes** aligned with [ccha23/cs1302](https://github.com/ccha23/cs1302) Lectures 1–9 & Labs 0–9
- **LectureX Review Coding Drills** with automated in-browser unit testing
- **Personal Missed & Flagged Review** deck

## Running Locally
Serve the root folder with any static HTTP server (required for ES modules):
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.
