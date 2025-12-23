import mongoose from 'mongoose';
import validator from 'validator';

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: [3, 'Prénom doit contenir au moins 3 caractères'],
        maxLength: [30, 'Prénom ne peut pas dépasser 30 caractères'],
    },
    lastName: {
        type: String,
        required: true,
        minLength: [3, 'Nom de famille doit contenir au moins 3 caractères'],
        maxLength: [30, 'Nom de famille ne peut pas dépasser 30 caractères'],
    },
    email: {
        type: String,
        required: true,
        validate: [validator.isEmail, 'Veuillez fournir un email valide'],
    },
    phone: {
        type: String,
        required: true,
        minLength: [10, 'Numéro de téléphone doit contenir au moins 10 chiffres'],
        maxLength: [15, 'Numéro de téléphone ne peut pas dépasser 15 chiffres'],
    },
    time: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    },
});

export const Reservation = mongoose.model('Reservation', reservationSchema);