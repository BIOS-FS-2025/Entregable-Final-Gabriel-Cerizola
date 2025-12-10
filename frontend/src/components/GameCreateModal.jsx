// src/components/GameCreateModal.jsx
import React, { useState } from "react";

export default function GameCreateModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    title: "",
    platform: "",
    year: "",
    genre: "",
    image: "",
    url: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Validación simple
    if (!form.title || !form.platform || !form.year || !form.genre || !form.description) {
      return alert("Completa todos los campos obligatorios.");
    }
    await onCreate(form);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-slate-900 p-6 rounded shadow-lg w-full max-w-lg text-white relative">
        <h2 className="text-2xl text-green-400 font-bold mb-4">Nueva Juego</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="title"
            placeholder="Título *"
            value={form.title}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
          />
          <input
            type="text"
            name="platform"
            placeholder="Plataforma *"
            value={form.platform}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
          />
          <input
            type="number"
            name="year"
            placeholder="Año de lanzamiento"
            value={form.year}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
          />
          <input
            type="text"
            name="genre"
            placeholder="Género *"
            value={form.genre}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
          />
          <input
            type="text"
            name="image"
            placeholder="URL Imagen"
            value={form.image}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
          />
          <input
            type="text"
            name="url"
            placeholder="URL oficial"
            value={form.url}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
          />
          <textarea
            name="description"
            placeholder="Descripción *"
            value={form.description}
            onChange={handleChange}
            className="p-2 rounded border border-green-500 bg-black text-white"
            rows={4}
          />

          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-red-600 rounded hover:bg-red-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 rounded hover:bg-green-600 text-black font-bold"
            >
              Crear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
