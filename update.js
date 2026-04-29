module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        message: "git pull"
      }
    },
    {
      when: "{{exists('app')}}",
      method: "shell.run",
      params: {
        path: "app",
        message: "git pull"
      }
    },
    {
      when: "{{exists('app')}}",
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
          "uv pip install -e \".[all]\""
        ]
      }
    },
    {
      when: "{{exists('app/env')}}",
      method: "hf.download",
      params: {
        "_": ["cocktailpeanut/llama-3-8b-instruct"],
        "local-dir": "app/text_encoders/cocktailpeanut/llama-3-8b-instruct"
      }
    },
    {
      when: "{{exists('app/env')}}",
      method: "hf.download",
      params: {
        "_": ["McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp"],
        "local-dir": "app/text_encoders/McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp"
      }
    },
    {
      when: "{{exists('app/env')}}",
      method: "hf.download",
      params: {
        "_": ["McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp-supervised"],
        "local-dir": "app/text_encoders/McGill-NLP/LLM2Vec-Meta-Llama-3-8B-Instruct-mntp-supervised"
      }
    },
    {
      when: "{{exists('app/env')}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python ../scripts/patch_text_encoder_adapters.py"
      }
    },
    {
      when: "{{exists('app/env')}}",
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: "python ../scripts/build_viser_client.py"
      }
    },
    {
      when: "{{exists('app/env')}}",
      method: "fs.write",
      params: {
        path: "cache/viser_client_built.txt",
        text: "ok"
      }
    }
  ]
}
