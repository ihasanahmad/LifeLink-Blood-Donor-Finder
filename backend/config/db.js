const mongoose = require('mongoose');

let mongoServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;

    // Try connecting to the configured URI first
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
      console.log(`MongoDB Connected: ${mongoose.connection.host}`);
      return;
    } catch (primaryErr) {
      console.warn(`Could not connect to ${uri}. Falling back to in-memory MongoDB...`);
    }

    // Fallback: spin up an in-memory MongoDB server
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoServer = await MongoMemoryServer.create();
    const memUri = mongoServer.getUri();
    await mongoose.connect(memUri);
    console.log(`✅ In-memory MongoDB started at ${memUri}`);

    // Seed default admin
    const User = require('../models/User');
    const existing = await User.findOne({ email: 'admin@lifelink.com' });
    if (!existing) {
      await User.create({
        name: 'Admin',
        email: 'admin@lifelink.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('✅ Default admin created: admin@lifelink.com / admin123');
    }
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
