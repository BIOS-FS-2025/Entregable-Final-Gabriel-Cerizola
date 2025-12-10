import React, { useState, useEffect } from "react";

export default function EditGameModal({ game, onCancel, onSave }) {
  const [form, setForm] = useState({
    title: "",
    platform: "",
    year: "",
    genre: "",
    image: "",
    url: "",
  });

  useEffect(() => {
    if (game) {
      setForm({
        title: game.title || "",
        platform: game.platform || "",
        year: game.year || "",
        genre: game.genre || "",
        image: game.image || "",
        url: game.url || "",
      });
    }
  }, [game]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación simple
    if (!form.title || !form.platform || !form.year || !form.genre || !form.image || !form.url) {
      return alert("Todos los campos son obligatorios");
    }

    onSave({ ...game, ...form });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-slate-900 p-6 rounded shadow-lg w-full max-w-md relative">
        <h2 className="text-green-400 text-xl font-bold mb-4">Editar Juego</h2>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Título"
            value={form.title}
            onChange={handleChange}
            className="p-2 rounded border border-green-400 bg-black text-white"
          />
          <input
            type="text"
            name="platform"
            placeholder="Plataforma"
            value={form.platform}
            onChange={handleChange}
            className="p-2 rounded border border-green-400 bg-black text-white"
          />
          <input
            type="number"
            name="year"
            placeholder="Año"
            value={form.year}
            onChange={handleChange}
            className="p-2 rounded border border-green-400 bg-black text-white"
          />
          <input
            type="text"
            name="genre"
            placeholder="Género"
            value={form.genre}
            onChange={handleChange}
            className="p-2 rounded border border-green-400 bg-black text-white"
          />
          <input
            type="text"
            name="image"
            placeholder="URL de la imagen"
            value={form.image}
            onChange={handleChange}
            className="p-2 rounded border border-green-400 bg-black text-white"
          />
          <input
            type="text"
            name="url"
            placeholder="Enlace externo"
            value={form.url}
            onChange={handleChange}
            className="p-2 rounded border border-green-400 bg-black text-white"
          />

          <div className="flex justify-between mt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-400 text-black font-bold rounded"
            >
              Guardar
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-red-600 text-white font-bold rounded"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
