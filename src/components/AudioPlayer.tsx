import { useState } from 'react'

export default function AudioPlayer({
  src,
  transcript,
}: {
  src: string
  transcript?: string
}) {
  const [showTranscript, setShowTranscript] = useState(false)

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      {src ? (
        <audio controls src={src} className="w-full">
          Ihr Browser unterstützt kein Audio.
        </audio>
      ) : (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
          <p className="font-medium text-slate-600">Keine Audiodatei hinterlegt.</p>
          <p className="mt-1">
            Legen Sie eine MP3 unter <code className="rounded bg-slate-200 px-1">/public/audio/</code>{' '}
            ab und tragen Sie den Pfad als <code className="rounded bg-slate-200 px-1">audioSrc</code>{' '}
            in der Aufgabe ein. Bis dahin können Sie mit dem Transkript üben.
          </p>
        </div>
      )}

      {transcript && (
        <div className="mt-3">
          <button
            onClick={() => setShowTranscript((s) => !s)}
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            {showTranscript ? 'Transkript ausblenden' : 'Transkript anzeigen'}
          </button>
          {showTranscript && (
            <div className="mt-2 max-h-56 space-y-2 overflow-y-auto rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-700">
              {transcript.split('\n\n').map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
