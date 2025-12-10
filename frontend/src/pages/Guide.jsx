import React, { useState, useEffect } from "react";
import axios from "axios";

export default function Guide({ user }) {
  const [guides, setGuides] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", game: "", image: "", url: "" });

  const token = localStorage.getItem("token");

  const fetchGuides = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/guides");
      setGuides(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Debes iniciar sesión");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/guides",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setGuides([...guides, res.data]);
      setForm({ title: "", content: "", game: "", image: "", url: "" });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Error al crear guía");
    }
  };

  useEffect(() => { fetchGuides(); }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl text-green-400 mb-4">Guías</h1>

      {user && (
        <form onSubmit={handleSubmit} className="mb-8 space-y-2">
          <input name="title" value={form.title} onChange={handleChange} placeholder="Título" required />
          <input name="content" value={form.content} onChange={handleChange} placeholder="Contenido" required />
          <input name="game" value={form.game} onChange={handleChange} placeholder="Juego" required />
          <input name="image" value={form.image} onChange={handleChange} placeholder="URL imagen" />
          <input name="url" value={form.url} onChange={handleChange} placeholder="URL guía" />
          <button type="submit" className="bg-green-500 px-4 py-2 rounded">Crear guía</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {guides.map((g) => (
          <div key={g._id} className="card p-4">
            <h2 className="text-xl text-neon-green">{g.title}</h2>
            <p>{g.content}</p>
            <p><strong>Juego:</strong> {g.game}</p>
            {g.image && <img src={g.image} alt={g.title} className="w-full h-40 object-cover my-2" />}
            {g.url && <a href={g.url} target="_blank" rel="noopener noreferrer" className="text-green-400 underline">Ver guía completa</a>}
          </div>
        ))}
      </div>
    </div>
  );
}
