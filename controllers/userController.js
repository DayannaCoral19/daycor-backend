/**
 * CONTROLADOR DE USUARIOS
 * CRUD de usuarios (solo administradores)
 */

const User = require('../models/User');

// Obtener todos los usuarios
const getUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
        res.json({
            success: true,
            count: users.length,
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener usuarios',
            error: error.message
        });
    }
};

// Obtener usuario por ID
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        res.json({ success: true, user });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener usuario',
            error: error.message
        });
    }
};

// Actualizar usuario
const updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        
        if (req.user._id.toString() === user._id.toString() && req.body.active === false) {
            return res.status(400).json({
                success: false,
                message: 'No puede desactivar su propia cuenta'
            });
        }
        
        if (req.body.name) user.name = req.body.name;
        if (req.body.email) user.email = req.body.email.toLowerCase();
        if (req.body.phone) user.phone = req.body.phone;
        if (req.body.address) user.address = req.body.address;
        if (req.body.role) user.role = req.body.role;
        if (req.body.active !== undefined) user.active = req.body.active;
        if (req.body.password) user.password = req.body.password;
        
        const updatedUser = await user.save();
        
        res.json({
            success: true,
            message: 'Usuario actualizado',
            user: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                address: updatedUser.address,
                role: updatedUser.role,
                active: updatedUser.active
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al actualizar usuario',
            error: error.message
        });
    }
};

// Eliminar usuario
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        
        if (req.user._id.toString() === user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'No puede eliminar su propia cuenta'
            });
        }
        
        await user.deleteOne();
        
        res.json({
            success: true,
            message: 'Usuario eliminado correctamente'
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al eliminar usuario',
            error: error.message
        });
    }
};

module.exports = { getUsers, getUserById, updateUser, deleteUser };