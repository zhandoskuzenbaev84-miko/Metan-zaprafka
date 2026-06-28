import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

// meyrlan
import BoshSahifa from './pages/meyrlan/BoshSahifa'
import NavbatOlish from './pages/meyrlan/NavbatOlish'
import Tolov from './pages/meyrlan/Tolov'

// qobil
import JonliTracker from './pages/qobil/JonliTracker'
import MeningChiptam from './pages/qobil/MeningChiptam'

// sohiba
import Filtrlar from './pages/sohiba/Filtrlar'
import ZapravkaProfil from './pages/sohiba/ZapravkaProfil'

// hairiddin
import Yordam from './pages/hairiddin/Yordam'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<BoshSahifa />} />
        <Route path="/navbat" element={<NavbatOlish />} />
        <Route path="/tolov" element={<Tolov />} />
        <Route path="/tracker" element={<JonliTracker />} />
        <Route path="/chipta" element={<MeningChiptam />} />
        <Route path="/filtrlar" element={<Filtrlar />} />
        <Route path="/profil" element={<ZapravkaProfil />} />
        <Route path="/yordam" element={<Yordam />} />
      </Route>
    </Routes>
  )
}
