import { spawnSync } from 'node:child_process'
import process from 'node:process'

// Valaxy 1.6.4 的 client/config.ts 在 client/shims.d.ts 已被 TS 自动加载时，
// 其两条 `@ts-expect-error virtual module` 会报 TS2578（上游类型噪声）。
// 这里仅过滤这两条已知的上游诊断，其余错误照常失败。
const result = spawnSync('vue-tsc', ['--noEmit', '--skipLibCheck'], {
  encoding: 'utf8',
  shell: process.platform === 'win32',
})
const stdout = result.stdout || ''
const stderr = result.stderr || ''
const lines = `${stdout}${stderr}`.split(/\r?\n/)
let ignored = 0
const kept = []
for (const line of lines) {
  const isUpstreamNoise = /node_modules.*valaxy\/client\/config\.ts\(\d+,\d+\): error TS2578: Unused '@ts-expect-error' directive\./.test(line)
  if (isUpstreamNoise) {
    ignored += 1
    continue
  }
  kept.push(line)
}
const output = kept.join('\n').trim()
if (output)
  console.log(output)
if (ignored)
  console.log(`[typecheck] ignored ${ignored} known upstream Valaxy TS2578 diagnostic(s).`)
process.exit(output ? 1 : 0)
