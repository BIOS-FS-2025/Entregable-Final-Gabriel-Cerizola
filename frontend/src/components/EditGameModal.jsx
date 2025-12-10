// src/components/EditGameModal.jsx
import React, { useState, useEffect } from "react";

export default function EditGameModal({ game, onCancel, onSave }) {
  const [form, setForm] = useState({
    title: "",
    platform: "",
    year: "",
    genre: "",
    image: "",
    url: "",
    description: "",
  });

  // Cargar datos del juego al abrir
  useEffect(() => {
    if (game) {
      setForm({
        title: game.title || "",
        platform: game.platform || "",
        year: game.year || "",
        genre: game.genre || "",
        image: game.image || "",
        url: game.url || "",
        description: game.description || "",
      });
    }
  }, [game]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validación simple
    if (!form.title || !form.platform || !form.genre || !form.description) {
      return alert("Completa todos los campos obligatorios.");
    }
    onSave({ ...game, ...form });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-slate-900 p-6 rounded shadow-lg w-full max-w-lg text-white relative">
        <h2 className="text-2xl text-yellow-400 font-bold mb-4">Editar Juego</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="title"
            placeholder="Título *"
            value={form.title}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
          />
          <input
            type="text"
            name="platform"
            placeholder="Plataforma *"
            value={form.platform}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
          />
          <input
            type="number"
            name="year"
            placeholder="Año de lanzamiento"
            value={form.year}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
          />
          <input
            type="text"
            name="genre"
            placeholder="Género *"
            value={form.genre}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
          />
          <input
            type="text"
            name="image"
            placeholder="URL Imagen"
            value={form.image}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
          />
          <input
            type="text"
            name="url"
            placeholder="URL oficial"
            value={form.url}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
          />
          <textarea
            name="description"
            placeholder="Descripción *"
            value={form.description}
            onChange={handleChange}
            className="p-2 rounded border border-yellow-500 bg-black text-white"
            rows={4}
          />

          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 bg-red-600 rounded hover:bg-red-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-400 rounded hover:bg-yellow-500 text-black font-bold"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}