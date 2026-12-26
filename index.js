/**
 * Host half of the Liquid Glass appearance bundle.
 * Declares the durable appearance fields as volatile plugin configuration, so
 * Harness persists them in the profile and the Client edits them live.
 */
import { createRequire } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const requireFromHere = createRequire(import.meta.url)
const schemaSearchPaths = [
  process.env.DSH_INSTALL_DIR,
  process.resourcesPath && path.join(process.resourcesPath, 'app.asar', 'dsh', 'node_modules'),
  process.resourcesPath && path.join(process.resourcesPath, 'app', 'dsh', 'node_modules'),
  path.join(path.dirname(process.execPath), 'resources', 'app.asar', 'dsh', 'node_modules'),
  path.dirname(fileURLToPath(import.meta.url)),
].filter(Boolean)
let schemaFile
for (const candidate of schemaSearchPaths) {
  try {
    schemaFile = requireFromHere.resolve('@deepseek-ai/schemastery', { paths: [candidate] })
    break
  } catch (_) { /* try the next installation anchor */ }
}
if (!schemaFile) throw new Error('Liquid Glass could not locate @deepseek-ai/schemastery from this Harness installation')
const schemaModule = await import(pathToFileURL(schemaFile).href)
const z = schemaModule.default

export const Config = z.object({
  enabled: z.boolean().default(true).volatile(),
  accent: z.string().default('#4c9aff').volatile(),
  opacity: z.number().min(20).max(100).default(100).volatile(),
  blur: z.number().min(4).max(40).default(22).volatile(),
  radius: z.number().min(8).max(36).default(24).volatile(),
  glow: z.number().min(0).max(100).default(70).volatile(),
  sidebarOpacity: z.number().min(0).max(100).default(62).volatile(),
  headerOpacity: z.number().min(0).max(100).default(55).volatile(),
  composerOpacity: z.number().min(0).max(100).default(78).volatile(),
  overlayOpacity: z.number().min(0).max(100).default(86).volatile(),
  motion: z.boolean().default(true).volatile(),
})

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  // This bundle ships its own appearance page in Plugins and the quick studio.
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })
}
