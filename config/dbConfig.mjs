import mongoose from 'mongoose';

export async function connectDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/Node-js');
        console.log('Conexión exitosa a MongoDB local');
    } catch (error) {
        console.error('Error de conexión a MongoDB', error);
        process.exit(1);
    }
}
