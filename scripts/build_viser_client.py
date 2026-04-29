from __future__ import annotations

import subprocess
import shutil
from pathlib import Path

import viser


def npm_command() -> str:
    npm = shutil.which("npm")
    if npm is None:
        raise RuntimeError("npm was not found on PATH")
    return npm


def main() -> None:
    client_dir = Path(viser.__file__).resolve().parent / "client"
    if not client_dir.exists():
        raise FileNotFoundError(f"Missing Viser client directory: {client_dir}")

    npm = npm_command()
    subprocess.check_call([npm, "install", "--legacy-peer-deps"], cwd=client_dir)
    subprocess.check_call([npm, "exec", "--", "vite", "build"], cwd=client_dir)


if __name__ == "__main__":
    main()
