const express = require('express');
const router = express.Router();
// Adicione o 'deleteRsvp' na importação abaixo:
const { createRsvp, getAllRsvps, deleteRsvp } = require('../controllers/rsvpController');

router.route('/')
    .post(createRsvp)  // Salvar
    .get(getAllRsvps); // Listar

// Nova rota para operações com ID específico
router.route('/:id')
    .delete(deleteRsvp); // Deletar

module.exports = router;