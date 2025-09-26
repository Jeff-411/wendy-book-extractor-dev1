// scripts/config.js
/**
 * Configuration module for Wendy's Book Extractor (simplified)
 * @module config
 */

import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

/**
 * Set __dirname equivalent for ES modules
 * @constant {string} __dirname - Directory name of the current module
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')

// Load .env
const envPath = path.resolve(rootDir, '.env')
dotenv.config({ path: envPath })

/**
 * Application configuration object
 * @constant {Object} CONFIG - Configuration settings for the application
 * @property {string} outputFolder - Folder path where extracted books will be saved
 * @property {string} logsDir - Directory path for log files
 * @property {Object} audioAssets - Paths to audio notification files
 */
export const CONFIG = {
  // CRITICAL: OUTPUT_FOLDER must be defined in .env at the project root
  outputFolder: process.env.OUTPUT_FOLDER,

  // Logs path
  logsDir: path.resolve(rootDir, 'logs'),

  // Audio asset paths
  audioAssets: {
    // CRITICAL: Filenames must match exactly
    success: path.join(__dirname, 'assets/audio/success.wav'),
    info: path.join(__dirname, 'assets/audio/info.wav'),
    error: path.join(__dirname, 'assets/audio/error.wav'),
  },
}

/**
 * Validates that required environment variables are present
 * @throws {Error} If OUTPUT_FOLDER environment variable is not set
 */
export const validateConfig = () => {
  if (!process.env.OUTPUT_FOLDER) {
    throw new Error(`Missing environment variable OUTPUT_FOLDER. Expected in ${envPath}`)
  }
}
