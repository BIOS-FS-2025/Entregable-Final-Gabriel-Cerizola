import Guide from "../models/Guide.js";

// Listar todas las guías
export const getGuides = async (req, res) => {
  try {
    const guides = await Guide.find();
    res.status(200).json(guides);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener las guías" });
  }
};

// Crear nueva guía
export const createGuide = async (req, res) => {
  try {
    const { title, content, game, image, url } = req.body;

    if (!title || !content || !game) {
      return res.status(400).json({ message: "Faltan campos obligatorios" });
    }

    const newGuide = new Guide({
      title,
      content,
      game,
      image,
      url,
      author: req.user?.name || "Admin" // si tienes auth, usa el nombre del usuario
    });

    await newGuide.save();
    res.status(201).json(newGuide);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear la guía" });
  }
};

// Editar guía
export const updateGuide = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;

    const guide = await Guide.findByIdAndUpdate(id, updatedData, { new: true });

    if (!guide) return res.status(404).json({ message: "Guía no encontrada" });

    res.status(200).json(guide);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al actualizar la guía" });
  }
};

// Borrar guía
export const deleteGuide = async (req, res) => {
  try {
    const { id } = req.params;

    const guide = await Guide.findByIdAndDelete(id);

    if (!guide) return res.status(404).json({ message: "Guía no encontrada" });

    res.status(200).json({ message: "Guía eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al borrar la guía" });
  }
};
