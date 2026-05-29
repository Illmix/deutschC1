import { NavLink } from 'react-router-dom'
import { sections } from '../content'

const linkBase =
  'flex flex-col gap-0.5 rounded-lg px-3 py-2.5 text-sm transition-colors'

function navClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? `${linkBase} bg-brand-600 text-white shadow-sm`
    : `${linkBase} text-slate-600 hover:bg-slate-100`
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6">
        <NavLink to="/" className="mb-6 flex items-center gap-2 px-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 font-serif text-lg font-bold text-white">
            C1
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-900">telc Deutsch C1</div>
            <div className="text-xs text-slate-500">Hochschule · Trainer</div>
          </div>
        </NavLink>

        <nav className="flex flex-col gap-1">
          <NavLink to="/" end className={navClass}>
            <span className="font-medium">Личный кабинет</span>
            <span className="text-xs opacity-70">Dashboard</span>
          </NavLink>

          <div className="mt-3 mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Prüfungsteile
          </div>
          {sections.map((s) => (
            <NavLink key={s.id} to={s.path} className={navClass}>
              <span className="font-medium">{s.title}</span>
              <span className="text-xs opacity-70">{s.titleRu}</span>
            </NavLink>
          ))}

          <div className="mt-3 mb-1 px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Mehr
          </div>
          <NavLink to="/verlauf" className={navClass}>
            <span className="font-medium">История и анализ</span>
            <span className="text-xs opacity-70">Verlauf & Analyse</span>
          </NavLink>
          <NavLink to="/simulation" className={navClass}>
            <span className="font-medium">Симуляция экзамена</span>
            <span className="text-xs opacity-70">Prüfungssimulation</span>
          </NavLink>
        </nav>

        <div className="mt-auto px-2 pt-6 text-xs text-slate-400">
          Lokal gespeichert · alle Daten bleiben in diesem Browser.
        </div>
      </aside>

      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  )
}
