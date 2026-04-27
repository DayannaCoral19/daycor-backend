// fix-admin-password.js - Corregir contraseña del administrador
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function fixAdminPassword() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Conectado a MongoDB\n');

        // Generar hash correcto de la contraseña
        const plainPassword = 'Admin1234*';
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(plainPassword, salt);
        
        console.log('📝 Contraseña original:', plainPassword);
        console.log('🔐 Hash generado:', hashedPassword);
        console.log('');

        // Actualizar la contraseña en la base de datos
        const result = await mongoose.connection.db.collection('users').updateOne(
            { email: 'dayannacor@hotmail.com' },
            { $set: { password: hashedPassword } }
        );

        if (result.modifiedCount > 0) {
            console.log('✅ Contraseña del administrador actualizada correctamente');
            console.log('📧 Email: dayannacor@hotmail.com');
            console.log('🔐 Contraseña: Admin1234*');
            console.log('💡 Ahora debería funcionar el login');
        } else if (result.matchedCount > 0) {
            console.log('⚠️ Usuario encontrado pero la contraseña ya estaba correcta');
        } else {
            console.log('❌ Usuario administrador no encontrado');
        }

        // Verificar que funcionó
        const user = await mongoose.connection.db.collection('users').findOne(
            { email: 'dayannacor@hotmail.com' }
        );
        
        console.log('\n📋 Verificación:');
        console.log('La contraseña ahora está encriptada:', user.password.startsWith('$2a') ? '✅ SÍ' : '❌ NO');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
}

fixAdminPassword();