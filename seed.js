/**
 * SCRIPT DE SEED
 * Carga datos iniciales en la base de datos
 * Ejecutar: node seed.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('📦 Conectado a MongoDB para seeding...\n');

        // Crear usuario administrador
        const adminEmail = 'dayannacor@hotmail.com';
        const existingAdmin = await User.findOne({ email: adminEmail });
        
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('Admin1234*', 10);
            await User.create({
                name: 'Administrador Daycor',
                email: adminEmail,
                phone: '3106571039',
                address: 'Calle 13 #7-54, Ipiales - Nariño',
                password: hashedPassword,
                role: 'admin',
                active: true
            });
            console.log('✅ Usuario administrador creado');
        } else {
            console.log('ℹ️  Usuario administrador ya existe');
        }

        // Crear productos de ejemplo
        const sampleProducts = [
            {
                codigo: 'LIB-001',
                descripcion: 'Cien Años de Soledad',
                referencia: 'REF-001',
                precioUnidad: 45000,
                precioPack: 250000,
                modulo: 'libreria',
                autor: 'Gabriel García Márquez',
                editorial: 'Planeta',
                promocion: true,
                resumen: 'La obra maestra del realismo mágico.'
            },
            {
                codigo: 'LIB-002',
                descripcion: 'El Alquimista',
                referencia: 'REF-002',
                precioUnidad: 35000,
                precioPack: 195000,
                modulo: 'libreria',
                autor: 'Paulo Coelho',
                editorial: 'Urano',
                promocion: false,
                resumen: 'Un viaje en busca de la leyenda personal.'
            },
            {
                codigo: 'PAP-001',
                descripcion: 'Cuaderno Profesional',
                referencia: 'REF-PAP-001',
                precioUnidad: 8500,
                precioPack: 45000,
                modulo: 'papeleria'
            }
        ];
        
        for (const product of sampleProducts) {
            const exists = await Product.findOne({ codigo: product.codigo });
            if (!exists) {
                await Product.create(product);
                console.log(`✅ Producto creado: ${product.descripcion}`);
            }
        }
        
        console.log('\n🎉 SEEDING COMPLETADO');
        process.exit(0);
        
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

seedDatabase();