const pool = require('../config/database');

class Directorio {
  static async findByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM directorio WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      'SELECT * FROM directorio WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  static async create(directorioData) {
    const { nombre, email, telefono, sexo, ocupacion, user_id } = directorioData;
    const [result] = await pool.execute(
      'INSERT INTO directorio (nombre, email, telefono, sexo, ocupacion, user_id) VALUES (?, ?, ?, ?, ?, ?)',
      [nombre, email, telefono, sexo, ocupacion, user_id]
    );
    return result.insertId;
  }

  static async update(id, directorioData) {
    const { nombre, email, telefono, sexo, ocupacion } = directorioData;
    await pool.execute(
      'UPDATE directorio SET nombre = ?, email = ?, telefono = ?, sexo = ?, ocupacion = ? WHERE id = ?',
      [nombre, email, telefono, sexo, ocupacion, id]
    );
  }

  static async delete(id) {
    await pool.execute('DELETE FROM directorio WHERE id = ?', [id]);
  }
}

module.exports = Directorio;
