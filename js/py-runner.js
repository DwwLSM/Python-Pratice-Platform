// Browser-based Python 3 runtime powered by Pyodide (loaded lazily on demand).
let pyodideInstance = null;
let pyodideLoadingPromise = null;

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.js";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) resolve();
      else existing.addEventListener("load", resolve, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error("Failed to load Pyodide runtime from CDN."));
    document.head.appendChild(script);
  });
}

export async function ensurePyodide(onStatus) {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideLoadingPromise) return pyodideLoadingPromise;

  pyodideLoadingPromise = (async () => {
    if (onStatus) onStatus("Loading Python 3 (Pyodide)...");
    await loadScript(PYODIDE_CDN);
    if (onStatus) onStatus("Initializing Python 3 interpreter...");
    const py = await window.loadPyodide();
    pyodideInstance = py;
    if (onStatus) onStatus("Python 3 ready");
    return py;
  })();

  try {
    return await pyodideLoadingPromise;
  } catch (err) {
    pyodideLoadingPromise = null;
    if (onStatus) onStatus("Python runtime unavailable offline");
    throw err;
  }
}

export async function runPythonCode(code, stdinText = "", onStatus) {
  const py = await ensurePyodide(onStatus);
  const lines = stdinText.split(/\r?\n/);

  const runnerSetup = `
import sys, io, builtins

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_stdin_lines = __stdin_lines__
_stdin_idx = 0

def _fake_input(prompt=""):
    global _stdin_idx
    if prompt:
        _stdout_buf.write(str(prompt))
    if _stdin_idx < len(_stdin_lines):
        val = _stdin_lines[_stdin_idx]
        _stdin_idx += 1
        return val
    return ""

_orig_stdout, _orig_stderr, _orig_input = sys.stdout, sys.stderr, builtins.input
sys.stdout = _stdout_buf
sys.stderr = _stderr_buf
builtins.input = _fake_input
`;

  py.globals.set("__stdin_lines__", py.toPy(lines));
  py.globals.set("__user_code__", code);

  try {
    const resultJson = await py.runPythonAsync(`
${runnerSetup}
import json, traceback
_error_text = ""
try:
    _ns = {"__name__": "__main__"}
    exec(compile(__user_code__, "<scratchpad>", "exec"), _ns)
except Exception:
    _error_text = traceback.format_exc()
finally:
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr
    builtins.input = _orig_input

json.dumps({
    "stdout": _stdout_buf.getvalue(),
    "stderr": _stderr_buf.getvalue(),
    "error": _error_text
})
`);
    return JSON.parse(resultJson);
  } finally {
    py.globals.delete("__stdin_lines__");
    py.globals.delete("__user_code__");
  }
}

export async function runPythonTests(userCode, testCode, onStatus) {
  const py = await ensurePyodide(onStatus);
  py.globals.set("__user_code__", userCode);
  py.globals.set("__test_code__", testCode);

  try {
    const resultJson = await py.runPythonAsync(`
import sys, io, json, traceback

_stdout_buf = io.StringIO()
_orig_stdout = sys.stdout
sys.stdout = _stdout_buf
_passed = False
_error_text = ""
try:
    _ns = {}
    exec(compile(__user_code__, "<solution>", "exec"), _ns)
    exec(compile(__test_code__, "<tests>", "exec"), _ns)
    _passed = True
except AssertionError as e:
    _error_text = "AssertionError: " + (str(e) if str(e) else "One or more test assertions failed.") + "\\n" + traceback.format_exc()
except Exception:
    _error_text = traceback.format_exc()
finally:
    sys.stdout = _orig_stdout

json.dumps({
    "passed": _passed,
    "stdout": _stdout_buf.getvalue(),
    "error": _error_text
})
`);
    return JSON.parse(resultJson);
  } finally {
    py.globals.delete("__user_code__");
    py.globals.delete("__test_code__");
  }
}

export async function runCodeRunnerCases(userCode, tests, onStatus) {
  const py = await ensurePyodide(onStatus);
  py.globals.set("__user_code__", userCode);
  py.globals.set("__cases_json__", JSON.stringify(tests));

  try {
    const resultJson = await py.runPythonAsync(`
import sys, io, json, traceback

_cases = json.loads(__cases_json__)
_results = []
_compile_error = ""
_base_ns = {}

try:
    exec(compile(__user_code__, "<answer>", "exec"), _base_ns)
except Exception:
    _compile_error = traceback.format_exc()

if _compile_error:
    for c in _cases:
        _results.append({
            "code": c["code"],
            "expected": c["expected"].replace("\\r\\n", "\\n").strip(),
            "got": "",
            "error": _compile_error,
            "passed": False
        })
else:
    for c in _cases:
        _buf = io.StringIO()
        _orig = sys.stdout
        sys.stdout = _buf
        _err = ""
        _ns = dict(_base_ns)
        try:
            exec(compile(c["code"], "<test>", "exec"), _ns)
        except Exception:
            _err = traceback.format_exc()
        finally:
            sys.stdout = _orig
        _got = _buf.getvalue().replace("\\r\\n", "\\n").strip()
        _exp = c["expected"].replace("\\r\\n", "\\n").strip()
        _passed = (not _err) and (_got == _exp)
        _results.append({
            "code": c["code"],
            "expected": _exp,
            "got": _got,
            "error": _err,
            "passed": _passed
        })

json.dumps({
    "allPassed": all(r["passed"] for r in _results),
    "compileError": _compile_error,
    "cases": _results
})
`);
    return JSON.parse(resultJson);
  } finally {
    py.globals.delete("__user_code__");
    py.globals.delete("__cases_json__");
  }
}

