
import Item from '../models/Item.js';

export const getItems = async (req, res) => {
  const items = await Item.find({ user: req.user });
  res.json(items);
};

export const createItem = async (req, res) => {
  const item = await Item.create({ ...req.body, user: req.user });
  res.json(item);
};

export const updateItem = async (req, res) => {
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
};

export const deleteItem = async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Eliminado' });
};
