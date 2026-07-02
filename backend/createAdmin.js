const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  const existing = await User.findOne({ email: 'admin@lifelink.com' });
  if (existing) {
    console.log('Admin already exists: admin@lifelink.com');
    process.exit();
  }

  await User.create({
    name: 'Admin',
    email: 'admin@lifelink.com',
    password: 'admin123',
    role: 'admin',
  });

  console.log('Admin created: admin@lifelink.com / admin123');
  process.exit();
};

createAdmin().catch(console.error);
