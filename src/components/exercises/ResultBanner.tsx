import type { ExerciseResult } from './result'

export default function ResultBanner({
  result,
  className = '',
}: {
  result: ExerciseResult
  className?: string
}) {
  const pct = result.max > 0 ? Math.round((result.score / result.max) * 100) : 0
  const good = pct >= 60
  return (
    <div
      className={`flex items-center justify-between rounded-lg border px-4 py-3 text-sm ${
        good
          ? 'border-green-300 bg-green-50 text-green-800'
          : 'border-amber-300 bg-amber-50 text-amber-800'
      } ${className}`}
    >
      <span>
        Ergebnis: <strong>{result.score}</strong> von <strong>{result.max}</strong> richtig (
        {pct}%)
      </span>
      <span className="font-medium">{good ? 'Bestanden ✓' : 'Weiter üben!'}</span>
    </div>
  )
}
