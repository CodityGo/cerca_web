const dotenv = require('dotenv')
const path = require('path')

// Con `nuxt build` (servidor Node). Con `nuxt generate` la landing es estática
// y se sirve directo desde S3 o el servidor web, sin PM2.
const envPath = path.resolve(__dirname, '.env')
const envVars = dotenv.config({ path: envPath }).parsed || {}

module.exports = {
  apps: [
    {
      name: 'cerca-landing',
      script: '.output/server/index.mjs',
      interpreter: 'node',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        ...envVars,
      },
      time: true,
      merge_logs: true,
    },
  ],
}
