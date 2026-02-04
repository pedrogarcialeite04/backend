const mongoose = require('mongoose');

const rsvpSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, "O nome é obrigatório"], 
        trim: true 
    },
    adults: { 
        type: Number, 
        required: [true, "A quantidade de adultos é obrigatória"] 
    },
    hasChildren: { 
        type: Boolean, 
        default: false 
    },
    childrenQty: { 
        type: String, 
        default: null // Pode ser "1", "2", "4+"
    },
    childrenDetails: { 
        type: String, 
        default: null,
        trim: true
    },
    confirmedAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Rsvp', rsvpSchema);