'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { execFileSync, fork } = require('node:child_process')
const root = path.resolve(__dirname, '..')
const host = '127.0.0.1'
const port = 3160

function ensureHtml(version) {
  const file = 'builds/AshMoon-' + version + '.html'
  const fullPath = path.join(root, file)
  function ready() {
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).size < 1024) return false
    const fd = fs.openSync(fullPath, 'r')
    const buf = Buffer.alloc(256)
    try { fs.readSync(fd, buf, 0, buf.length, 0) } finally { fs.closeSync(fd) }
    return /<!doctype html|<html/i.test(buf.toString())
  }
  if (ready()) return
  console.log('Загружаю через Git LFS только ' + file)
  const env = { ...process.env }
  delete env.GIT_LFS_SKIP_SMUDGE
  execFileSync('git', ['lfs', 'pull', '--include=' + file, '--exclude=', 'origin'],
    { cwd: root, env, stdio: 'inherit' })
  if (!ready()) throw new Error('Не удалось получить ' + file + '. Проверьте доступ к Git LFS.')
}

function launch() {
  const dir = path.join(root, '.tmp13')
  fs.mkdirSync(dir, { recursive: true })
  const log = fs.openSync(path.join(dir, 'codespaces19.log'), 'a')
  const child = fork(__filename, ['--serve'], {
    cwd: root, detached: true, stdio: ['ignore', log, log, 'ipc']
  })
  fs.closeSync(log)
  child.once('exit', () => {
    console.error('Не удалось запустить AshMoon. Проверьте порт 3160 и .tmp13/codespaces19.log.')
    process.exitCode = 1
  })
  child.once('message', () => {
    child.removeAllListeners('exit')
    child.disconnect()
    child.unref()
    console.log('AshMoon 1.9 запущена. Игра для телефона готовится на порту 3161. Оставьте оба порта закрытыми (Private).')
  })
}

// In an ordinary checkout this script does not start services or fetch files.
if (process.env.CODESPACES !== 'true') {
  console.log('Автозапуск доступен только в GitHub Codespaces.')
} else if (process.argv[2] === '--serve' && process.send) {
  const server = require('../server19.cjs')
  server.listen(port, host, () => process.send('ready'))
  if (process.env.CODESPACE_NAME && process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN) {
    require('./mobile.cjs')().catch(err => console.error('Мобильная версия не запущена', err.message))
  }
} else if (process.argv[2] === '--rebuild') {
  ensureHtml('1.8.1')
  execFileSync(process.execPath, ['build19.cjs'], { cwd: root, stdio: 'inherit' })
  console.log('Сборка обновлена. Перезагрузите вкладку с игрой.')
} else {
  ensureHtml('1.9')
  launch()
}
