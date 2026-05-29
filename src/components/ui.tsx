import type { ReactNode } from 'react'

export function PageHeader({
  title,
  titleRu,
  children,
}: {
  title: string
  titleRu?: string
  children?: ReactNode
}) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-8 py-4 backdrop-blur">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        {titleRu && <p className="text-sm text-slate-500">{titleRu}</p>}
      </div>
      <div className="flex items-center gap-2">{children}</div>
    </header>
  )
}

export function Card({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}>
      {children}
    </div>
  )
}

type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
}

export function Button({ variant = 'primary', className = '', ...props }: BtnProps) {
  const styles: Record<string, string> = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700',
    secondary: 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50',
    ghost: 'text-slate-600 hover:bg-slate-100',
    danger: 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100',
  }
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}

/** A dropdown to switch between loaded tasks within a section. */
export function TaskPicker<T extends { id: string }>({
  tasks,
  current,
  onChange,
  label,
}: {
  tasks: T[]
  current: string
  onChange: (id: string) => void
  label: (t: T) => string
}) {
  return (
    <select
      value={current}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-brand-500 focus:outline-none"
    >
      {tasks.map((t) => (
        <option key={t.id} value={t.id}>
          {label(t)}
        </option>
      ))}
    </select>
  )
}
