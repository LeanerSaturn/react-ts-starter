import { Navigate, Route, Routes } from 'react-router-dom'

import AppLayout from '@/layouts/AppLayout'
import About from '@/pages/About'
import Home from '@/pages/Home'

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
