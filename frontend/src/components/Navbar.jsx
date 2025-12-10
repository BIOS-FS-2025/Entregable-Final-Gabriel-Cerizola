import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/"); // Vuelve al catálogo principal
  };

  return (
    <nav className="bg-black text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-2xl text-green-400">
        GameVault
      </Link>

      <div className="flex gap-4 items-center">
        <Link to="/" className="hover:text-green-400">
          Analisis
        </Link>
        <Link to="/guides" className="hover:text-green-400">
          Guías
        </Link>

        {!user ? (
          <>
            <Link to="/login" className="hover:text-green-400">
              Login
            </Link>
            <Link to="/register" className="hover:text-green-400">
              Register
            </Link>
          </>
        ) : (
          <>
            <span>Bienvenido, {user?.name || "Usuario"}</span>
            <button
              onClick={logout}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Cerrar sesión
            </button>
          </>
        )}
      </div>
    </nav>
  );
}