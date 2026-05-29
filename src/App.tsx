import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Lesen from './pages/Lesen'
import Sprachbausteine from './pages/Sprachbausteine'
import Hoeren from './pages/Hoeren'
import Schreiben from './pages/Schreiben'
import Sprechen from './pages/Sprechen'
import Verlauf from './pages/Verlauf'
import Simulation from './pages/Simulation'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/lesen" element={<Lesen />} />
        <Route path="/sprachbausteine" element={<Sprachbausteine />} />
        <Route path="/hoeren" element={<Hoeren />} />
        <Route path="/schreiben" element={<Schreiben />} />
        <Route path="/sprechen" element={<Sprechen />} />
        <Route path="/verlauf" element={<Verlauf />} />
        <Route path="/simulation" element={<Simulation />} />
      </Routes>
    </Layout>
  )
}
