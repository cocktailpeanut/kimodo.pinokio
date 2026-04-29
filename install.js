module.exports = {
  requires: {
    bundle: "ai"
  },
  run: [
    {
      method: "fs.write",
      params: {
        path: "cache/TMPDIR/.keep",
        text: ""
      }
    },
    {
      method: "fs.write",
      params: {
        path: "cache/UV_CACHE_DIR/.keep",
        text: ""
      }
    },
    {
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: {
        message: "git clone https://github.com/nv-tlabs/kimodo.git app"
      }
    },
    {
      method: "script.start",
      params: {
        uri: "torch.js",
        params: {
          venv: "env",
          path: "app"
        }
      }
    },
    {
      method: "hf.download",
      params: {
        "_": ["cocktailpeanut/llama-3-8b-instruct"],
        "local-dir": "app/text_encoders/cocktailpeanut/llama-3-8b-instruct"
      }
    },
    {
      method: "hf.download",
      params: {
        "_": ["McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp"],
        "local-dir": "app/text_encoders/McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp"
      }
    },
    {
      method: "hf.download",
      params: {
        "_": ["McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp-supervised"],
        "local-dir": "app/text_encoders/McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp-supervised"
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python ../scripts/patch_text_encoder_adapters.py"
      }
    },
    {
      method: "shell.run",
      params: {
        build: true,
        env: {
          TMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TEMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TMPDIR: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          UV_CACHE_DIR: "{{path.resolve(cwd, 'cache/UV_CACHE_DIR')}}"
        },
        venv: "env",
        path: "app",
        message: [
          "uv pip install --upgrade pip setuptools wheel",
          "uv pip install huggingface_hub hf_xet",
          "uv pip install -e \".[all]\""
        ]
      }
    },
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python ../scripts/build_viser_client.py"
      }
    },
    {
      method: "fs.write",
      params: {
        path: "cache/viser_client_built.txt",
        text: "ok"
      }
    },
    {
      method: "input",
      params: {
        title: "Installation completed",
        description: "Kimodo is installed. The launcher uses the local text encoder prepared from cocktailpeanut/llama-3-8b-instruct."
      }
    }
  ]
}
