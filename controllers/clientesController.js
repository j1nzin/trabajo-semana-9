const db = require('../models/db');

function listarClientes(req, res) {
  db.all('SELECT * FROM cliente ORDER BY id_cliente DESC', [], (error, rows) => {
    if (error) {
      return res.status(500).json({ ok: false, mensaje: 'Error al listar clientes.' });
    }
    return res.status(200).json({ ok: true, cantidad: rows.length, clientes: rows });
  });
}

function obtenerCliente(req, res) {
  const { id } = req.params;

  db.get('SELECT * FROM cliente WHERE id_cliente = ?', [id], (error, row) => {
    if (error) {
      return res.status(500).json({ ok: false, mensaje: 'Error al buscar cliente.' });
    }
    if (!row) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado.' });
    }
    return res.status(200).json({ ok: true, cliente: row });
  });
}

function crearCliente(req, res) {
  const { nombre, email, telefono } = req.body;

  const sql = 'INSERT INTO cliente (nombre, email, telefono) VALUES (?, ?, ?)';
  db.run(sql, [nombre, email, telefono], function (error) {
    if (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({
          ok: false,
          mensaje: 'El correo electrónico ya existe. No se puede registrar duplicado.'
        });
      }
      return res.status(500).json({ ok: false, mensaje: 'Error al crear cliente.' });
    }

    return res.status(201).json({
      ok: true,
      mensaje: 'Cliente creado correctamente.',
      id_cliente: this.lastID
    });
  });
}

function actualizarCliente(req, res) {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;

  const sql = `
    UPDATE cliente
    SET nombre = ?, email = ?, telefono = ?
    WHERE id_cliente = ?
  `;

  db.run(sql, [nombre, email, telefono, id], function (error) {
    if (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        return res.status(409).json({
          ok: false,
          mensaje: 'El correo electrónico ya está registrado por otro cliente.'
        });
      }
      return res.status(500).json({ ok: false, mensaje: 'Error al actualizar cliente.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado.' });
    }

    return res.status(200).json({ ok: true, mensaje: 'Cliente actualizado correctamente.' });
  });
}

function eliminarCliente(req, res) {
  const { id } = req.params;

  db.run('DELETE FROM cliente WHERE id_cliente = ?', [id], function (error) {
    if (error) {
      return res.status(500).json({ ok: false, mensaje: 'Error al eliminar cliente.' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ ok: false, mensaje: 'Cliente no encontrado.' });
    }

    return res.status(200).json({ ok: true, mensaje: 'Cliente eliminado correctamente.' });
  });
}

module.exports = {
  listarClientes,
  obtenerCliente,
  crearCliente,
  actualizarCliente,
  eliminarCliente
};
