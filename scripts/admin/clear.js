// scripts/admin/clear.js
/**
 * Admin utility: Clears logs and test folders; re-seeds z_ZIPS with sample ZIPs.
 *
 * Steps:
 * 1) Truncate logs/*.log
 * 2) Preserve _usage.md in z_BOOKS/ and z_ZIPS/, delete all other files
 * 3) Copy assets/z1.zip and assets/z2.zip to z_ZIPS/
 *
 * CRITICAL (do not alter):
 * - Preserve files named exactly: "_usage.md"
 * - Log files to clear: "error.log", "combined.log"
 * - ZIPs to seed: "z1.zip", "z2.zip"
 */

import path from 'path'
import { fileURLToPath } from 'url'
import { promises as fs } from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..', '..')

// Directories
const logsDir = path.resolve(rootDir, 'logs')
const zBooksDir = path.resolve(rootDir, 'z_BOOKS')
const zZipsDir = path.resolve(rootDir, 'z_ZIPS')
const assetsDir = path.resolve(rootDir, 'assets')

// CRITICAL filenames (must match exactly)
const USAGE_BASENAME = '_usage.md'
const LOG_FILES = ['error.log', 'combined.log']
const ZIP_SOURCES = ['z1.zip', 'z2.zip']

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true })
}

async function clearLogs() {
  await ensureDir(logsDir)
  for (const name of LOG_FILES) {
    const p = path.join(logsDir, name)
    // Create or truncate file
    await fs.writeFile(p, '')
    console.log(`Cleared log: ${p}`)
  }
}

async function deleteFilesExceptUsage(dir) {
  await ensureDir(dir)
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    // Preserve usage file exactly
    if (entry.isFile() && entry.name === USAGE_BASENAME) continue

    if (entry.isFile()) {
      await fs.unlink(full)
      console.log(`Deleted file: ${full}`)
    }
    // Requirement only specifies deleting files; directories (if any) are left intact
  }
}

async function seedZips() {
  await ensureDir(zZipsDir)
  for (const zipName of ZIP_SOURCES) {
    const src = path.join(assetsDir, zipName)
    const dest = path.join(zZipsDir, zipName)
    // Validate source exists
    await fs.access(src)
    await fs.copyFile(src, dest)
    console.log(`Copied: ${src} -> ${dest}`)
  }
}

async function main() {
  try {
    await clearLogs()
    await deleteFilesExceptUsage(zBooksDir)
    await deleteFilesExceptUsage(zZipsDir)
    await seedZips()
    console.log('\nAdmin clear completed successfully.')
    process.exit(0)
  } catch (err) {
    console.error(`Admin clear failed: ${err?.message || err}`)
    process.exit(1)
  }
}

main()
