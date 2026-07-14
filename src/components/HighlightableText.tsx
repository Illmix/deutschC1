import { useRef, useState } from 'react'

// A reading pane the user can highlight with the mouse. Selecting text and
// releasing the mouse wraps it in <mark>; clicking an existing mark removes it.
// DOM is mutated directly (outside React) — mount with a `key` per passage so a
// task switch remounts a clean pane.

export default function HighlightableText({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(true)

  const paragraphs = text.split('\n\n')

  function highlightSelection() {
    if (!enabled) return
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed || !ref.current) return
    const range = sel.getRangeAt(0)
    if (!ref.current.contains(range.commonAncestorContainer)) return
    try {
      const mark = document.createElement('mark')
      mark.appendChild(range.extractContents())
      range.insertNode(mark)
      sel.removeAllRanges()
    } catch {
      /* ignore unsupported selections */
    }
  }

  function onClick(e: React.MouseEvent) {
    const target = e.target as HTMLElement
    if (target.tagName === 'MARK') {
      const parent = target.parentNode
      while (target.firstChild) parent?.insertBefore(target.firstChild, target)
      parent?.removeChild(target)
    }
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Lesetext — markieren mit der Maus
        </span>
        <label className="flex items-center gap-1.5 text-xs text-slate-500">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
          Markieren
        </label>
      </div>
      <div
        ref={ref}
        onMouseUp={highlightSelection}
        onClick={onClick}
        className="reading flex-1 space-y-3 overflow-y-auto rounded-lg border border-slate-200 bg-white p-5 text-[15px] leading-relaxed text-slate-800"
      >
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <p className="mt-1 text-xs text-slate-400">
        Tipp: markierte Stelle anklicken, um die Markierung zu entfernen.
      </p>
    </div>
  )
}
