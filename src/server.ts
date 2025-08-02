import { app } from './app'
import { _env } from './env'

app
  .listen({
    port: _env.SERVER_PORT,
  })
  .then(() => {
    console.log(`Server Running on ${_env.SERVER_PORT}`)
  })
