const express = require('express');
const router = express.Router();
const { validarCliente } = require('../middleware/validation');
const clientesController = require('../controllers/clientesController');

router.get('/', clientesController.listarClientes);
router.get('/:id', clientesController.obtenerCliente);
router.post('/', validarCliente, clientesController.crearCliente);
router.put('/:id', validarCliente, clientesController.actualizarCliente);
router.delete('/:id', clientesController.eliminarCliente);

module.exports = router;
