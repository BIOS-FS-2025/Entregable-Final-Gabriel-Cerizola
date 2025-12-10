import React, { useState } from "react";

export default function EditGuideModal({ guide, onClose, onUpdate }) {
  const [form, setForm] = useState({
    title: guide.title,
    content: guide.content,
    game: guide.game,
    image: guide.image,
    url: guide.url,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/guides/${guide._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Error al actualizar guía");

      const data = await res.json();
      onUpdate(data);
      onClose();
    } catch (err) {
      console.error(err);
      alert("No se pudo actualizar la guía");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Editar Guía</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="text"
            name="title"
            placeholder="Título"
            value={form.title}
            onChange={handleChange}
            required
            className="p-2 rounded bg-gray-800 text-white"
          />
          <textarea
            name="content"
            placeholder="Contenido"
            value={form.content}
            onChange={handleChange}
            required
            className="p-2 rounded bg-gray-800 text-white"
          />
          <input
            type="text"
            name="game"
            placeholder="Juego"
            value={form.game}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 text-white"
          />
          <input
            type="text"
            name="image"
            placeholder="URL de imagen"
            value={form.image}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 text-white"
          />
          <input
            type="text"
            name="url"
            placeholder="URL"
            value={form.url}
            onChange={handleChange}
            className="p-2 rounded bg-gray-800 text-white"
          />

          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-red-600 rounded"
            >
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-yellow-500 rounded">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
