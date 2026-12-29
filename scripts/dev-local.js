import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const processes = [
  {
    name: 'client',
    command: process.execPath,
    args: [path.join(rootDir, 'client/node_modules/vite/bin/vite.js'), '--host', '0.0.0.0', '--port', '5173'],
    cwd: path.join(rootDir, 'client'),
  },
  {
    name: 'server',
    command: process.execPath,
    args: [path.join(rootDir, 'server/src/index.js')],
    cwd: path.join(rootDir, 'server'),
  },
]

const children = processes.map(({ name, command, args, cwd }) => {
  const child = spawn(command, args, {
    cwd,
    env: process.env,
    stdio: 'inherit',
  })

  child.on('exit', (code, signal) => {
    if (signal) {
      console.error(`[${name}] exited from signal ${signal}`)
    } else {
      console.error(`[${name}] exited with code ${code}`)
    }

    for (const running of children) {
      if (running !== child && running.exitCode === null) running.kill()
    }
  })

  return child
})

const stop = signal => {
  for (const child of children) {
    if (child.exitCode === null) child.kill(signal)
  }
}

process.on('SIGINT', () => stop('SIGINT'))
process.on('SIGTERM', () => stop('SIGTERM'))
