const Fruit = require('../models/fruitModel');

exports.getAllFruits = async (req, res) => {
  try {
    const fruits = await Fruit.getAll();
    res.json({ success: true, data: fruits });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getFruitById = async (req, res) => {
  try {
    const fruit = await Fruit.getById(req.params.id);
    if (!fruit) return res.status(404).json({ success: false, message: 'Fruit not found' });
    res.json({ success: true, data: fruit });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.createFruit = async (req, res) => {
  try {
    const { name, color, price } = req.body;
    if (!name || !color || !price) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }
    const id = await Fruit.create(name, color, price);
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateFruit = async (req, res) => {
  try {
    const { name, color, price } = req.body;
    const affected = await Fruit.update(req.params.id, name, color, price);
    if (affected === 0) return res.status(404).json({ success: false, message: 'Fruit not found' });
    res.json({ success: true, message: 'Updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteFruit = async (req, res) => {
  try {
    const affected = await Fruit.delete(req.params.id);
    if (affected === 0) return res.status(404).json({ success: false, message: 'Fruit not found' });
    res.json({ success: true, message: 'Deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};