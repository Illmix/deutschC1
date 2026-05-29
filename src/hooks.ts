import { useCallback, useEffect, useState } from 'react'
import {
  getAttempts,
  getRecordings,
  saveAttempt as dbSaveAttempt,
  saveRecording as dbSaveRecording,
  deleteAttempt as dbDeleteAttempt,
  deleteRecording as dbDeleteRecording,
} from './db'
import type { Attempt, Recording } from './types'

export function makeId(prefix = 'id'): string {
  const rnd =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2)
  return `${prefix}-${rnd}`
}

export function useAttempts() {
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setAttempts(await getAttempts())
    setLoading(false)
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const save = useCallback(
    async (a: Attempt) => {
      await dbSaveAttempt(a)
      await refresh()
    },
    [refresh],
  )

  const remove = useCallback(
    async (id: string) => {
      await dbDeleteAttempt(id)
      await refresh()
    },
    [refresh],
  )

  return { attempts, loading, save, remove, refresh }
}

export function useRecordings() {
  const [recordings, setRecordings] = useState<Recording[]>([])
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setRecordings(await getRecordings())
    setLoading(false)
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const save = useCallback(
    async (r: Recording) => {
      await dbSaveRecording(r)
      await refresh()
    },
    [refresh],
  )

  const remove = useCallback(
    async (id: string) => {
      await dbDeleteRecording(id)
      await refresh()
    },
    [refresh],
  )

  return { recordings, loading, save, remove, refresh }
}
