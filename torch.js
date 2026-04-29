module.exports = {
  run: [
    {
      when: "{{gpu === 'nvidia' && platform === 'win32'}}",
      method: "shell.run",
      params: {
        venv: "{{args && args.venv ? args.venv : null}}",
        path: "{{args && args.path ? args.path : '.'}}",
        env: {
          TMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TEMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TMPDIR: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          UV_CACHE_DIR: "{{path.resolve(cwd, 'cache/UV_CACHE_DIR')}}"
        },
        message: "uv pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128 --force-reinstall"
      },
      next: null
    },
    {
      when: "{{gpu === 'nvidia' && platform === 'linux'}}",
      method: "shell.run",
      params: {
        venv: "{{args && args.venv ? args.venv : null}}",
        path: "{{args && args.path ? args.path : '.'}}",
        env: {
          TMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TEMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TMPDIR: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          UV_CACHE_DIR: "{{path.resolve(cwd, 'cache/UV_CACHE_DIR')}}"
        },
        message: "uv pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu128 --force-reinstall"
      },
      next: null
    },
    {
      when: "{{gpu === 'amd' && platform === 'linux'}}",
      method: "shell.run",
      params: {
        venv: "{{args && args.venv ? args.venv : null}}",
        path: "{{args && args.path ? args.path : '.'}}",
        env: {
          TMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TEMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TMPDIR: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          UV_CACHE_DIR: "{{path.resolve(cwd, 'cache/UV_CACHE_DIR')}}"
        },
        message: "uv pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/rocm6.3 --force-reinstall"
      },
      next: null
    },
    {
      method: "shell.run",
      params: {
        venv: "{{args && args.venv ? args.venv : null}}",
        path: "{{args && args.path ? args.path : '.'}}",
        env: {
          TMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TEMP: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          TMPDIR: "{{path.resolve(cwd, 'cache/TMPDIR')}}",
          UV_CACHE_DIR: "{{path.resolve(cwd, 'cache/UV_CACHE_DIR')}}"
        },
        message: "uv pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cpu --force-reinstall"
      }
    }
  ]
}
