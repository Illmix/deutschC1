// IndexedDB persistence (attempts + audio recordings). Local-only: everything
// stays in this browser. `idb` gives us a small promise-based wrapper.

import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Attempt, Recording } from './types'

interface TrainerDB extends DBSchema {
  attempts: {
    key: string
    value: Attempt
    indexes: { 'by-date': number; 'by-section': string }
  }
  recordings: {
    key: string
    value: Recording
    indexes: { 'by-date': number }
  }
}

let dbPromise: Promise<IDBPDatabase<TrainerDB>> | null = null

function db() {
  if (!dbPromise) {
    dbPromise = openDB<TrainerDB>('telc-c1-trainer', 1, {
      upgrade(database) {
        const attempts = database.createObjectStore('attempts', { keyPath: 'id' })
        attempts.createIndex('by-date', 'date')
        attempts.createIndex('by-section', 'section')
        const recordings = database.createObjectStore('recordings', { keyPath: 'id' })
        recordings.createIndex('by-date', 'date')
      },
    })
  }
  return dbPromise
}

// ── Attempts ──────────────────────────────────────────────────────────────

export async function saveAttempt(attempt: Attempt): Promise<void> {
  await (await db()).put('attempts', attempt)
}

export async function getAttempts(): Promise<Attempt[]> {
  const all = await (await db()).getAllFromIndex('attempts', 'by-date')
  return all.reverse() // newest first
}

export async function deleteAttempt(id: string): Promise<void> {
  await (await db()).delete('attempts', id)
}

// ── Recordings (audio blobs) ────────────────────────────────────────────────

export async function saveRecording(rec: Recording): Promise<void> {
  await (await db()).put('recordings', rec)
}

export async function getRecordings(): Promise<Recording[]> {
  const all = await (await db()).getAllFromIndex('recordings', 'by-date')
  return all.reverse()
}

export async function deleteRecording(id: string): Promise<void> {
  await (await db()).delete('recordings', id)
}

// ── Session reset ─────────────────────────────────────────────────────────
// Wipe everything the user has produced (attempts + recordings) in one go.

export async function clearSession(): Promise<void> {
  const d = await db()
  const tx = d.transaction(['attempts', 'recordings'], 'readwrite')
  await Promise.all([
    tx.objectStore('attempts').clear(),
    tx.objectStore('recordings').clear(),
    tx.done,
  ])
}
