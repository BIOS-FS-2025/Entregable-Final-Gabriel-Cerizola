import React, { useState } from "react";
import axios from "axios";

export default function CreateGuideModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [game, setGame] = useState("");
  const [image, setImage] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "/api/guides",
        { title, content, game, image, url },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onSave(res.data);
      onClose();
    } catch (error) {
      console.error(error);
      alert("Error al crear la guía");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-6 rounded shadow-lg w-full max-w-md">
        <h2 className="text-green-400 text-xl mb-4">Crear Nueva Guía</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-2 rounded border border-green-400 bg-gray-800 text-white"
            required
          />
          <textarea
            placeholder="Contenido"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="p-2 rounded border border-green-400 bg-gray-800 text-white"
            required
          />
          <input
            placeholder="Juego"
            value={game}
            onChange={(e) => setGame(e.target.value)}
            className="p-2 rounded border border-green-400 bg-gray-800 text-white"
          />
          <input
            placeholder="Imagen URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="p-2 rounded border border-green-400 bg-gray-800 text-white"
          />
          <input
            placeholder="URL de la guía"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="p-2 rounded border border-green-400 bg-gray-800 text-white"
          />

          <div className="flex justify-end gap-2 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-red-600 rounded hover:bg-red-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 rounded hover:bg-green-600"
            >
              Crear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
