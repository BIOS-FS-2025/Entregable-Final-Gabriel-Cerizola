import React, { useState } from "react";

export default function CreateGuide({ onCreate, onClose }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    game: "",
    link: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onCreate(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-slate-900 border border-green-500 rounded-xl p-6 w-full max-w-lg shadow-lg shadow-green-500/20">
        <h2 className="text-green-400 text-2xl font-bold mb-4">➕ Nueva Guía</h2>
        <form onSubmit={handleSubmit} className="grid gap-3">
          {["title", "content", "game", "link"].map(field => (
            <input
              key={field}
              name={field}
              placeholder={field.toUpperCase()}
              value={form[field]}
              onChange={handleChange}
              required={field !== "link"}
              className="p-2 bg-black border border-green-500 rounded text-white"
            />
          ))}
          <div className="flex gap-3 mt-4">
            <button type="submit" className="flex-1 bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded">
              Guardar
            </button>
            <button type="button" onClick={onClose} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
