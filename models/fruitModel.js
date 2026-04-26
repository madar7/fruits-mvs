const db = require('../config/db');

class Fruit {
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM fruits');
    return rows;
  }

  static async getById(id) {
    const [rows] = await db.query('SELECT * FROM fruits WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(name, color, price) {
    const [result] = await db.query(
      'INSERT INTO fruits (name, color, price) VALUES (?, ?, ?)',
      [name, color, price]
    );
    return result.insertId;
  }

  static async update(id, name, color, price) {
    const [result] = await db.query(
      'UPDATE fruits SET name = ?, color = ?, price = ? WHERE id = ?',
      [name, color, price, id]
    );
    return result.affectedRows;
  }

  static async delete(id) {
    const [result] = await db.query('DELETE FROM fruits WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

module.exports = Fruit;