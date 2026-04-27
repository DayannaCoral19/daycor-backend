/**
 * CONEXIÓN A MONGODB
 * Este archivo establece la conexión con la base de datos
 */

const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`✅ MongoDB Conectado: ${conn.connection.host}`);
        console.log(`📚 Base de datos: ${conn.connection.name}`);
    } catch (error) {
        console.error(`❌ Error de conexión: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;