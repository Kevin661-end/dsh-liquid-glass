// Build the single-file client artifact that Harness loads. No dependencies.
const fs = require('node:fs')
const path = require('node:path')
const root = __dirname
const css = fs.readFileSync(path.join(root, 'src', 'glass.css'), 'utf8')
const template = fs.readFileSync(path.join(root, 'src', 'client.template.js'), 'utf8')
const marker = '/*__GLASS_CSS__*/'
if (!template.includes(marker)) throw new Error('CSS marker missing from client template')
const output = template.replace(marker, JSON.stringify(css))
new Function(output) // syntax check only; this does not execute the bundle
fs.writeFileSync(path.join(root, 'client.js'), output, 'utf8')
console.log(`client.js built: ${output.length} bytes`)
