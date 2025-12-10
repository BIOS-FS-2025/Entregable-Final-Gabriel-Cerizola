// src/controllers/userController.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // no devolvemos password
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
};

// Crear un usuario (register)
export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ ok: false, msg: "Todos los campos son obligatorios" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ ok: false, msg: "Email ya registrado" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    // Generar JWT
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.status(201).json({ ok: true, user: newUser, token });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

// Obtener un usuario por id
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ ok: false, msg: "Usuario no encontrado" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

// Actualizar usuario
export const updateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ ok: false, msg: "Usuario no encontrado" });

    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);

    await user.save();
    res.json({ ok: true, user });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};

// Borrar usuario
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ ok: false, msg: "Usuario no encontrado" });
    res.json({ ok: true, msg: "Usuario eliminado" });
  } catch (err) {
    res.status(500).json({ ok: false, msg: err.message });
  }
};