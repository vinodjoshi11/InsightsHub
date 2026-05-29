import fs from 'fs'
import path from 'path'

export const DB_PATH = path.join(process.cwd(), 'src/lib/db.json')

export function readDB<T>(defaultValue: T): T {
  try {
    if (!fs.existsSync(DB_PATH)) {
      writeDB(defaultValue)
      return defaultValue
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8')
    return JSON.parse(data) as T
  } catch (error) {
    console.error('Failed to read DB:', error)
    return defaultValue
  }
}

export function writeDB<T>(data: T): void {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    console.error('Failed to write DB:', error)
  }
}
