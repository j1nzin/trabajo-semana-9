function validarCliente(req, res, next) {
  const { nombre, email, telefono } = req.body;

  if (!nombre || !email || !telefono) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Los campos nombre, email y telefono son obligatorios.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      ok: false,
      mensaje: 'El formato del correo electrónico no es válido.'
    });
  }

  if (String(nombre).trim().length < 2) {
    return res.status(400).json({
      ok: false,
      mensaje: 'El nombre debe tener al menos 2 caracteres.'
    });
  }

  if (String(telefono).trim().length < 8) {
    return res.status(400).json({
      ok: false,
      mensaje: 'El teléfono debe tener al menos 8 caracteres.'
    });
  }

  req.body.nombre = String(nombre).trim();
  req.body.email = String(email).trim().toLowerCase();
  req.body.telefono = String(telefono).trim();

  next();
}

module.exports = { validarCliente };
