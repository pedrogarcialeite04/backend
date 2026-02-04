const Rsvp = require('../models/Rsvp');

exports.createRsvp = async (req, res) => {
    try {
        console.log("📥 [BODY]", req.body); // Mostra o que chegou do site

        const { name, adults, hasChildren, childrenQty, childrenDetails } = req.body;

        if (!name || !adults) {
            return res.status(400).json({ success: false, error: 'Nome e quantidade de adultos são obrigatórios.' });
        }

        const newRsvp = await Rsvp.create({
            name,
            adults,
            hasChildren,
            childrenQty: hasChildren ? childrenQty : null,
            childrenDetails: hasChildren ? childrenDetails : null
        });

        console.log("✅ Salvo com sucesso ID:", newRsvp._id);

        res.status(201).json({
            success: true,
            data: newRsvp
        });
    } catch (error) {
        console.error("🔥 Erro no Controller:", error);
        res.status(500).json({ success: false, error: 'Erro interno do servidor.' });
    }
};

exports.getAllRsvps = async (req, res) => {
    try {
        const rsvps = await Rsvp.find().sort({ confirmedAt: -1 });
        res.status(200).json({
            success: true,
            count: rsvps.length,
            data: rsvps
        });
    } catch (error) {
        res.status(500).json({ success: false, error: 'Erro ao buscar dados.' });
    }
};
// ... (mantenha o código anterior igual)

// @desc    Excluir uma confirmação
// @route   DELETE /api/rsvp/:id
exports.deleteRsvp = async (req, res) => {
    try {
        const rsvp = await Rsvp.findById(req.params.id);

        if (!rsvp) {
            return res.status(404).json({ success: false, error: 'Convidado não encontrado' });
        }

        await rsvp.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        console.error("Erro ao excluir:", error);
        res.status(500).json({ success: false, error: 'Erro ao excluir convidado.' });
    }
};