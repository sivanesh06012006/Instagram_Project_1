// Runs the fake API (json-server) and the React app together: npm start
import { spawn } from 'node:child_process'

const run = (args) => spawn(process.execPath, args, { stdio: 'inherit' })

const apps = [
  run(['node_modules/json-server/lib/cli/bin.js', '--watch', 'db/db.json', '--port', '3000']),
  run(['node_modules/vite/bin/vite.js', '--open']),
]

// If one stops, stop the other too
apps.forEach((app) => app.on('exit', () => { apps.forEach((a) => a.kill()); process.exit() }))
