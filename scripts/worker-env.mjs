import { readFileSync, writeFileSync } from 'node:fs'

// Keep local .env files out of the Worker. Wrangler supplies runtime bindings.
const file = '.open-next/cloudflare/next-env.mjs'
const source = readFileSync(file, 'utf8')
const modes = ['production', 'development', 'test']
if (!modes.every(mode => source.includes('export const ' + mode + ' ='))) {
  throw new Error('Unexpected OpenNext environment module. Review it before deploying.')
}
writeFileSync(file, modes.map(mode => 'export const ' + mode + ' = {};').join('\n') + '\n')
