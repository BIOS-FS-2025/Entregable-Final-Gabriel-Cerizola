// src/pages/Games.jsx
import React, { useState, useEffect } from "react";
import GameCard from "../components/GameCard";
import GameCreateModal from "../components/GameCreateModal";
import EditGameModal from "../components/EditGameModal";

export default function Games({ user }) {
  const [games, setGames] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [editingGame, setEditingGame] = useState(null);

  const isAdmin = user?.role === "admin";
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/games");
      const data = await res.json();
      setGames(data.games || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ======================
  // CREATE GAME
  // ======================
  const createGame = async (form) => {
    if (!token) return alert("Solo admin puede crear juegos.");

    try {
      const res = await fetch("http://localhost:5000/api/games", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) return alert(data.msg || "Error al crear juego");

      setGames([...games, data.game]);
      setShowCreate(false);
    } catch (err) {
      console.error(err);
      alert("Error al crear juego");
    }
  };

  // ======================
  // DELETE GAME
  // ======================
  const deleteGame = async (id) => {
    if (!confirm("¿Eliminar este juego?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/games/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Error al eliminar juego");

      setGames(games.filter((g) => g._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error al eliminar juego");
    }
  };

  // ======================
  // SAVE EDITED GAME
  // ======================
  const saveEdited = (updatedGame) => {
    setGames(games.map((g) => (g._id === updatedGame._id ? updatedGame : g)));
    setEditingGame(null);
  };

  return (
    <div className="bg-black min-h-screen p-6 text-white">
      <h1 className="text-green-400 text-4xl font-bold mb-6">🎮 GameVault</h1>

      {/* ADMIN CREATE BUTTON */}
      {isAdmin && (
        <button
          onClick={() => setShowCreate(true)}
          className="mb-6 px-6 py-3 bg-green-500 text-black font-bold rounded hover:bg-green-600"
        >
          ＋ Nuevo Juego
        </button>
      )}

      {/* CREATE MODAL */}
      {showCreate && (
        <GameCreateModal
          onClose={() => setShowCreate(false)}
          onCreate={createGame}
        />
      )}

      {/* GAMES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((game) => (
          <GameCard
            key={game._id}
            game={game}
            isAdmin={isAdmin}
            onEdit={() => setEditingGame(game)}
            onDelete={() => deleteGame(game._id)}
          />
        ))}
      </div>

      {/* EDIT MODAL */}
      {editingGame && (
        <EditGameModal
          game={editingGame}
          onCancel={() => setEditingGame(null)}
          onSave={saveEdited}
        />
      )}
    </div>
  );
}
