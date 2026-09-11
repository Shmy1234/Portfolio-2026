"""Run both real-browser suites, preserving failures from either one."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parent
failed = False
for filename in ('interactive.py', 'recovery.py'):
    result = subprocess.run([sys.executable, str(root / filename)], check=False)
    failed = result.returncode != 0 or failed
raise SystemExit(1 if failed else 0)
