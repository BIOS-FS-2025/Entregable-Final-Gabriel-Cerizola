import React from "react";

export default function GameCard({ game, deleteGame, onEdit, isAdmin }) {
  return (
    <div className="bg-slate-900 border border-green-500 rounded-xl overflow-hidden 
                    hover:scale-105 transition-transform duration-300 shadow-lg">
      <img
        src={game.image || 'https://via.placeholder.com/600x400'}
        alt={game.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h2 className="text-green-400 text-xl font-bold">{game.title}</h2>
        <p className="text-gray-400 text-sm mt-2">{game.description}</p>

        <div className="mt-3 text-sm text-gray-300">
          <div><strong>Plataforma:</strong> {game.platform || '—'}</div>
          <div><strong>Año:</strong> {game.year || '—'}</div>
          <div><strong>Género:</strong> {game.genre || '—'}</div>
        </div>

        {/* Botón al sitio oficial */}
        {game.url && (
          <div className="mt-3">
            <a
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded inline-block"
            >
              🌐 Sitio oficial
            </a>
          </div>
        )}

        {/* Botones solo para admin */}
        {isAdmin && (
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => onEdit(game)}
              className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black py-2 rounded"
            >
              ✏️ Editar
            </button>

            <button
              onClick={() => {
                if (confirm(`¿Eliminar "${game.title}"?`)) deleteGame(game._id);
              }}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded"
            >
              🗑️ Eliminar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
