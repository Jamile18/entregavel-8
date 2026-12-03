import { NavLink } from 'react-router-dom'

export default function NavBar() {
  const estilo = ({ isActive }) =>
    isActive
      ? 'text-pink-400 font-bold'
      : 'text-white hover:text-pink-300'

  return (
    <nav className="fixed top-0 w-full bg-slate-900 p-4 shadow-lg z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">
          JS Store
        </h1>

        <div className="flex gap-6">
          <NavLink to="/" end className={estilo}>
            Home
          </NavLink>

          <NavLink to="/produtos" className={estilo}>
            Produtos
          </NavLink>
        </div>
      </div>
    </nav>
  )
}