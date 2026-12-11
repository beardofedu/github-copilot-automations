"""Scoreboard for the parallel/fleet demo.

For every module in factory/machines/, checks that:
  1. the module and each public function have docstrings, and
  2. tests/test_<module>.py exists and passes.

Run from the factory-floor directory:  python3 tools/check_fleet.py
Exits non-zero until every machine is documented and tested.
"""

import ast
import io
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
MACHINES = ROOT / "factory" / "machines"
TESTS = ROOT / "tests"


def missing_docstrings(path):
    tree = ast.parse(path.read_text())
    missing = [] if ast.get_docstring(tree) else ["<module>"]
    for node in tree.body:
        if isinstance(node, ast.FunctionDef) and not node.name.startswith("_"):
            if not ast.get_docstring(node):
                missing.append(node.name)
    return missing


def run_tests(test_file):
    suite = unittest.defaultTestLoader.discover(str(TESTS), pattern=test_file.name, top_level_dir=str(ROOT))
    if suite.countTestCases() == 0:
        return False, "no tests found"
    result = unittest.TextTestRunner(stream=io.StringIO(), verbosity=0).run(suite)
    if result.wasSuccessful():
        return True, f"{result.testsRun} passed"
    return False, f"{len(result.failures) + len(result.errors)} of {result.testsRun} failed"


def main():
    sys.path.insert(0, str(ROOT))
    modules = sorted(p for p in MACHINES.glob("*.py") if p.name != "__init__.py")
    complete = 0
    print("MACHINE        DOCS   TESTS")
    for module in modules:
        docs = missing_docstrings(module)
        test_file = TESTS / f"test_{module.stem}.py"
        if test_file.exists():
            ok, detail = run_tests(test_file)
        else:
            ok, detail = False, "missing"
        docs_status = "ok" if not docs else "missing: " + ", ".join(docs)
        mark = "✅" if ok and not docs else "⬜"
        complete += ok and not docs
        print(f"{mark} {module.stem:<11} {docs_status:<6} | tests: {detail}")
    print(f"\n{complete}/{len(modules)} machines complete")
    return 0 if complete == len(modules) else 1


if __name__ == "__main__":
    sys.exit(main())
