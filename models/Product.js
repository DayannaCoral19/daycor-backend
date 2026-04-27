/**
 * MODELO DE PRODUCTO
 * Define cómo se guardan los productos en MongoDB
 */

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        codigo: {
            type: String,
            required: [true, 'El código es obligatorio'],
            unique: true,
            uppercase: true,
            trim: true
        },
        descripcion: {
            type: String,
            required: [true, 'La descripción es obligatoria'],
            trim: true
        },
        referencia: {
            type: String,
            required: [true, 'La referencia es obligatoria'],
            trim: true
        },
        precioUnidad: {
            type: Number,
            required: [true, 'El precio unitario es obligatorio'],
            min: 0
        },
        precioPack: {
            type: Number,
            required: [true, 'El precio por pack es obligatorio'],
            min: 0
        },
        imagen: {
            type: String,
            default: 'https://placehold.co/300x200/cccccc/white?text=Sin+Imagen'
        },
        estado: {
            type: String,
            enum: ['activo', 'inactivo'],
            default: 'activo'
        },
        modulo: {
            type: String,
            required: true,
            enum: ['papeleria', 'oficina', 'libreria', 'detalles']
        },
        // Campos específicos para libros
        autor: {
            type: String,
            default: 'Autor por definir'
        },
        editorial: {
            type: String,
            default: 'Editorial por definir'
        },
        promocion: {
            type: Boolean,
            default: false
        },
        categorias: [String],
        resumen: {
            type: String,
            default: 'Sin resumen disponible'
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Product', productSchema);