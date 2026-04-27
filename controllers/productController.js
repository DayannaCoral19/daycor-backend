/**
 * CONTROLADOR DE PRODUCTOS
 * CRUD de productos
 */

const Product = require('../models/Product');

// Obtener productos (con filtros)
const getProducts = async (req, res) => {
    try {
        const filter = {};
        
        if (req.query.modulo) {
            filter.modulo = req.query.modulo;
        }
        
        if (req.query.promocion === 'true') {
            filter.promocion = true;
        }
        
        if (!req.user) {
            filter.estado = 'activo';
        }
        
        const products = await Product.find(filter);
        
        res.json({
            success: true,
            count: products.length,
            products
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener productos',
            error: error.message
        });
    }
};

// Obtener producto por ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }
        res.json({ success: true, product });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener producto',
            error: error.message
        });
    }
};

// Crear producto (solo admin)
const createProduct = async (req, res) => {
    try {
        const exists = await Product.findOne({ codigo: req.body.codigo });
        if (exists) {
            return res.status(400).json({
                success: false,
                message: `El código ${req.body.codigo} ya existe`
            });
        }
        
        const product = await Product.create(req.body);
        
        res.status(201).json({
            success: true,
            message: 'Producto creado correctamente',
            product
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al crear producto',
            error: error.message
        });
    }
};

// Actualizar producto (solo admin)
const updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }
        
        const allowedUpdates = ['codigo', 'descripcion', 'referencia', 'precioUnidad', 
            'precioPack', 'imagen', 'estado', 'promocion', 'autor', 'editorial', 'resumen'];
        
        allowedUpdates.forEach(field => {
            if (req.body[field] !== undefined) {
                product[field] = req.body[field];
            }
        });
        
        const updatedProduct = await product.save();
        
        res.json({
            success: true,
            message: 'Producto actualizado',
            product: updatedProduct
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al actualizar producto',
            error: error.message
        });
    }
};

// Eliminar producto (solo admin)
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        
        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Producto no encontrado'
            });
        }
        
        await product.deleteOne();
        
        res.json({
            success: true,
            message: 'Producto eliminado correctamente'
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar producto',
            error: error.message
        });
    }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
