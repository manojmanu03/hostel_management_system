const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

async function createUsers() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/hostel-management');
    console.log('✅ Connected to MongoDB');
    
    // Clear existing users
    await User.deleteMany({});
    console.log('🗑️ Cleared existing users');
    
    // Create admin user
    const adminPassword = await bcrypt.hash('Admin@123!', 12);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@hostelhaven.com',
      password: adminPassword,
      role: 'admin',
      isEmailVerified: true
    });
    console.log('✅ Admin user created:', admin.email);
    
    // Create warden user
    const wardenPassword = await bcrypt.hash('Warden@123!', 12);
    const warden = await User.create({
      name: 'Warden User',
      email: 'warden@hostelhaven.com',
      password: wardenPassword,
      role: 'warden',
      isEmailVerified: true
    });
    console.log('✅ Warden user created:', warden.email);
    
    // Create student user
    const studentPassword = await bcrypt.hash('Student@123!', 12);
    const student = await User.create({
      name: 'Student User',
      email: 'student@hostelhaven.com',
      password: studentPassword,
      role: 'student',
      isEmailVerified: true,
      studentId: 'STU001',
      year: 2,
      branch: 'Computer Science',
      college: 'Tech College'
    });
    console.log('✅ Student user created:', student.email);
    
    console.log('\n🎉 All users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('👨‍💼 Admin: admin@hostelhaven.com / Admin@123!');
    console.log('👮‍♂️ Warden: warden@hostelhaven.com / Warden@123!');
    console.log('🎓 Student: student@hostelhaven.com / Student@123!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating users:', error);
    process.exit(1);
  }
}

createUsers();
