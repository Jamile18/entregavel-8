import { BrowserRouter, Routes, Route, Outlet, Link } from 'react-router-dom'

import NavBar from './components/NavBar'
import Home from './pages/Home'
import Produtos from './pages/Produtos'
import Detalhes from './pages/Detalhes'

function Layout() {
  return (
    <>
      <NavBar />

      <main className="max-w-6xl mx-auto pt-24 px-4 pb-10 min-h-screen">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-white text-center p-5">
        JS Store | Desenvolvido por Jamile Reis
      </footer>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/produto/:id" element={<Detalhes />} />
          <Route path="*" element={<Link to="/">Voltar ao inicio</Link>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}