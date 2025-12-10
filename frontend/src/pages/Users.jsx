import React, { useState } from 'react'

export default function Users({ mode }) {
  const [form, setForm] = useState({ email: '', password: '', name: '' })

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const url = mode === 'login' 
      ? 'http://localhost:5000/api/auth/login'
      : 'http://localhost:5000/api/auth/register'

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) return alert(data?.msg || 'Error')

      if (mode === 'login') {
        localStorage.setItem('token', data.token)
        alert('Login exitoso!')
      } else {
        alert('Registro exitoso!')
      }

      setForm({ email: '', password: '', name: '' })
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="bg-black min-h-screen flex items-center justify-center p-6 text-white">
      <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-xl border border-green-500 w-full max-w-sm shadow-lg shadow-green-500/20">
        <h2 className="text-green-400 text-2xl font-bold mb-4">
          {mode === 'login' ? '🔑 Login' : '📝 Registrarse'}
        </h2>

        {mode === 'register' && (
          <input
            name="name"
            placeholder="Nombre"
            value={form.name}
            onChange={handleChange}
            required
            className="p-2 mb-3 bg-black border border-green-500 rounded text-white w-full"
          />
        )}

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="p-2 mb-3 bg-black border border-green-500 rounded text-white w-full"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="p-2 mb-3 bg-black border border-green-500 rounded text-white w-full"
        />

        <button type="submit" className="bg-green-500 hover:bg-green-600 text-black font-bold py-2 rounded w-full">
          {mode === 'login' ? 'Login' : 'Registrar'}
        </button>
      </form>
    </div>
  )
}
