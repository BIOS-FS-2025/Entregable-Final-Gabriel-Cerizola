import React, { useState } from "react";
import EditGuideModal from "./EditGuideModal";
import axios from "axios";

export default function GuideCard({ guide, user, onGuideUpdated, onGuideDeleted }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("¿Seguro que querés eliminar esta guía?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/guides/${guide._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      onGuideDeleted(guide._id);
    } catch (error) {
      console.error(error);
      alert("Error al borrar la guía");
    }
  };

  return (
    <div className="bg-gray-800 p-4 rounded shadow mb-4">
      <h3 className="text-green-400 text-lg font-bold">{guide.title}</h3>
      <p className="text-white">{guide.content}</p>
      {guide.game && <p className="text-gray-400">Juego: {guide.game}</p>}
      {guide.image && (
        <img
          src={guide.image}
          alt={guide.title}
          className="w-full max-w-xs mt-2 rounded"
        />
      )}
      {guide.url && (
        <p className="mt-2">
          URL:{" "}
          <a
            href={guide.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 hover:underline"
          >
            {guide.url}
          </a>
        </p>
      )}

      {user?.role === "admin" && (
        <div className="flex gap-2 mt-3">
          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 bg-yellow-500 rounded hover:bg-yellow-600"
          >
            Editar
          </button>
          <button
            onClick={handleDelete}
            className="px-3 py-1 bg-red-600 rounded hover:bg-red-700"
          >
            Borrar
          </button>
        </div>
      )}

      {isEditing && (
        <EditGuideModal
          guide={guide}
          onClose={() => setIsEditing(false)}
          onSave={onGuideUpdated}
        />
      )}
    </div>
  );
}
