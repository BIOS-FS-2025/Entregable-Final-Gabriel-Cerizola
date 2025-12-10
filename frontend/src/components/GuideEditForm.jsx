import React, { useState } from "react";

export default function GuideEditForm({ guide, onSave, onCancel }) {
  if (!guide) return null; // 🔹 Evita render si guide es null

  const [title, setTitle] = useState(guide.title || "");
  const [description, setDescription] = useState(guide.description || "");
  const [url, setUrl] = useState(guide.url || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...guide, title, description, url });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
      <div className="bg-gray-900 p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-white text-xl mb-4">Editar Guía</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-2 rounded bg-gray-800 text-white border border-green-400"
            required
          />
          <textarea
            placeholder="Descripción"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="p-2 rounded bg-gray-800 text-white border border-green-400"
            required
          />
          <input
            type="url"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="p-2 rounded bg-gray-800 text-white border border-green-400"
          />
          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1 bg-red-600 rounded hover:bg-red-700 text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-green-600 rounded hover:bg-green-700 text-white"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
