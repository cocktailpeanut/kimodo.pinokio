module.exports = async (kernel) => {
  const port = await kernel.port()
  return {
    daemon: true,
    run: [
      {
        method: "shell.run",
        params: {
          venv: "env",
          env: {
            SERVER_NAME: "127.0.0.1",
            SERVER_PORT: String(port),
            TEXT_ENCODER_MODE: "local",
            TEXT_ENCODERS_DIR: "{{path.resolve(cwd, 'app/text_encoders')}}",
            TEXT_ENCODER_DEVICE: "{{args && (args.lowvram === true || args.lowvram === 'true') ? 'cpu' : ((gpu === 'nvidia' || (gpus && gpus.includes('nvidia'))) ? 'cuda' : 'cpu')}}"
          },
          path: "app",
          message: "kimodo_demo",
          on: [{
            event: "/(http:\\/\\/[0-9.:]+)/",
            done: true
          }]
        }
      },
      {
        method: "local.set",
        params: {
          url: "{{input.event[1]}}"
        }
      }
    ]
  }
}
