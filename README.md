# Kimodo Pinokio Launcher

Kimodo is NVIDIA's kinematic motion diffusion model for generating controllable 3D human and humanoid motions from text prompts and kinematic constraints. This launcher installs the Kimodo demo and starts the local web UI.

## Use

1. Click **Install**.
2. Click **Start Low VRAM** for smaller GPUs. This sets `TEXT_ENCODER_DEVICE=cpu`, which Kimodo documents as reducing VRAM usage below 3 GB.
3. Click **Start** for normal GPU text encoding.

The demo opens from the **Open Web UI** menu item after startup.

## Notes

The single install flow downloads the Kimodo-compatible LLM2Vec adapters, uses `cocktailpeanut/llama-3-8b-instruct` as the local Llama base mirror, configures the local adapter JSON, installs Kimodo, and builds Viser's web client with Pinokio's Node/NPM toolchain. `start.js` sets `TEXT_ENCODERS_DIR` so Kimodo loads these prepared local folders instead of requesting the gated upstream base repo. The first generation still downloads Kimodo motion checkpoints automatically.

## API

JavaScript:

```javascript
fetch("http://127.0.0.1:7860/")
  .then((res) => res.text())
  .then(console.log)
```

Python:

```python
import requests

response = requests.get("http://127.0.0.1:7860/")
print(response.text)
```

Curl:

```bash
curl http://127.0.0.1:7860/
```

For programmatic motion generation, use Kimodo's installed CLI inside the launcher environment:

```bash
kimodo_gen "A person walks forward." --model Kimodo-SOMA-RP-v1 --duration 5.0 --output output
```
