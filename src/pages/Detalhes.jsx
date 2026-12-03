import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Produtos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [busca, setBusca] = useState('')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(dados => setProdutos(dados))
      .catch(() => setErro('Erro ao carregar produtos.'))
      .finally(() => setCarregando(false))
  }, [])

  const filtrados = produtos.filter(produto =>
    produto.title.toLowerCase().includes(busca.toLowerCase())
  )

  if (carregando) return <p>Carregando produtos...</p>
  if (erro) return <p className="text-red-600">{erro}</p>

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">
        Catálogo de produtos
      </h1>

      <input
        type="text"
        placeholder="Pesquisar produto..."
        value={busca}
        onChange={e => setBusca(e.target.value)}
        className="border rounded-lg p-3 w-full mb-6 bg-white"
      />

      {filtrados.length === 0 && (
        <p>Nenhum produto encontrado.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtrados.map(produto => (
          <div
            key={produto.id}
            className="bg-white rounded-xl shadow-md p-5 flex flex-col"
          >
            <img
              src={produto.image}
              alt={produto.title}
              className="h-48 w-full object-contain mb-4"
            />

            <h2 className="font-bold mb-3">
              {produto.title}
            </h2>

            <p className="text-purple-700 font-bold mb-4">
              US$ {produto.price.toFixed(2)}
            </p>

            <Link
              to={`/produto/${produto.id}`}
              className="mt-auto bg-purple-700 text-white text-center p-2 rounded-lg"
            >
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}