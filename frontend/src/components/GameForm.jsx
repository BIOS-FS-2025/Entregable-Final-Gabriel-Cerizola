import React, { useState } from 'react'

export default function GameForm({ addGame }) {

  const [game, setGame] = useState({
    title: '',
    description: '',
    price: '',
    image: ''
  })

  const handleChange = (e) => {
    setGame({ ...game, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addGame(game)
    setGame({ title: '', description: '', price: '', image: '' })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 border border-green-500 rounded-xl p-4 mb-6"
    >
      <h2 className="text-green-400 font-bold mb-3">
        ➕ Agregar Juego
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <input
          className="p-2 rounded bg-black text-white border border-green-500"
          name="title"
          placeholder="Título"
          value={game.title}
          onChange={handleChange}
          required
        />
        <input
          className="p-2 rounded bg-black text-white border border-green-500"
          name="description"
          placeholder="Descripción"
          value={game.description}
          onChange={handleChange}
          required
        />
        <input
          className="p-2 rounded bg-black text-white border border-green-500"
          name="price"
          placeholder="Precio"
          value={game.price}
          onChange={handleChange}
          required
        />
        <input
          className="p-2 rounded bg-black text-white border border-green-500"
          name="image"
          placeholder="URL imagen"
          value={game.image}
          onChange={handleChange}
          required
        />
      </div>

      <button className="mt-4 px-4 py-2 bg-green-500 text-black rounded font-bold">
        Guardar
      </button>
    </form>
  )
}