import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Inicio from './components/inicio.jsx'
import DetalleArticulo from './components/DetalleArticulo.jsx'

// Agrega más páginas según tu proyecto

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="*" element={<Inicio />} />
        <Route path="/articulo/:id" element={<DetalleArticulo />} />
      </Routes>
    </BrowserRouter>
  )
}