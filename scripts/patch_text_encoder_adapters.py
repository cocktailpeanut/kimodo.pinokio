from __future__ import annotations

import json
from pathlib import Path


APP_DIR = Path.cwd()
TEXT_ENCODERS_DIR = APP_DIR / "text_encoders"

BASE_MODEL_DIR = TEXT_ENCODERS_DIR / "cocktailpeanut" / "llama-3-8b-instruct"
ADAPTER_DIRS = [
    TEXT_ENCODERS_DIR / "McGill-NLP" / "LLM2Vec-Meta-Llama-3-8B-Instruct-mntp",
    TEXT_ENCODERS_DIR / "McGill-NLP" / "LLM2Vec-Meta-Llama-3-8B-Instruct-mntp-supervised",
]


def read_base_model_snapshot() -> str:
    revision = (BASE_MODEL_DIR / "refs" / "main").read_text(encoding="utf-8").strip()
    snapshot = BASE_MODEL_DIR / "snapshots" / revision
    if not snapshot.exists():
        raise FileNotFoundError(f"Missing base model snapshot: {snapshot}")
    return str(snapshot.resolve())


def patch_adapter_config(adapter_dir: Path, base_model_path: str) -> None:
    config_path = adapter_dir / "adapter_config.json"
    with config_path.open("r", encoding="utf-8") as file:
        config = json.load(file)

    config["base_model_name_or_path"] = base_model_path

    with config_path.open("w", encoding="utf-8") as file:
        json.dump(config, file, indent=2)
        file.write("\n")


def main() -> None:
    base_model_path = read_base_model_snapshot()
    for adapter_dir in ADAPTER_DIRS:
        patch_adapter_config(adapter_dir, base_model_path)
    print(f"Patched text encoder adapters to use {base_model_path}")


if __name__ == "__main__":
    main()
