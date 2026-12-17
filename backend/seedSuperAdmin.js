import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config();

const SUPERADMIN_CONFIG = {
  username: process.env.SUPERADMIN_USERNAME || 'superadmin',
  name: process.env.SUPERADMIN_NAME || 'Super Admin',
  email: process.env.SUPERADMIN_EMAIL || 'superadmin@academy.com',
  phoneNumber: process.env.SUPERADMIN_PHONE || '9995982324',
  password: process.env.SUPERADMIN_PASSWORD || 'SuperAdmin@123',
  role: 'Super Admin',
  department: 'Executive',
  designation: 'Academy Director',
  salary: 120000
};

const seedSuperAdmin = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in environment variables.');
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB.');

    const existing = await User.findOne({
      $or: [
        { email: SUPERADMIN_CONFIG.email },
        { username: SUPERADMIN_CONFIG.username }
      ]
    });

    if (existing) {
      existing.name = SUPERADMIN_CONFIG.name;
      existing.username = SUPERADMIN_CONFIG.username;
      existing.email = SUPERADMIN_CONFIG.email;
      existing.phoneNumber = SUPERADMIN_CONFIG.phoneNumber;
      existing.role = 'Super Admin';
      existing.password = SUPERADMIN_CONFIG.password;
      await existing.save();
      console.log(`Updated existing Super Admin credential: ${existing.username} (${existing.email})`);
    } else {
      const created = await User.create(SUPERADMIN_CONFIG);
      console.log(`Seeded new Super Admin credential: ${created.username} (${created.email})`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Failed to seed Super Admin:', error.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
};

seedSuperAdmin();
