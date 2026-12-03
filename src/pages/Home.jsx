import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center items-center text-center p-6 bg-gradient-to-br from-pink-100 to-purple-200 rounded-2xl">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Bem-vindo à JS Store
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Explore nosso catálogo de produtos.
      </p>

      <Link
        to="/produtos"
        className="bg-purple-700 text-white px-8 py-3 rounded-xl"
      >
        Ver produtos
      </Link>
    </section>
  )
}