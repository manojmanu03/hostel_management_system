require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

const testLogin = async () => {
  try {
    console.log('🚀 Testing Login Functionality...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected');

    // Clear existing users and create fresh test users
    console.log('🗑️ Clearing existing users...');
    await User.deleteMany({});

    // Create test users with simple approach
    console.log('👥 Creating fresh test users...');
    
    const testUsers = [
      {
        name: 'System Administrator',
        email: 'admin@hostelhaven.com',
        password: 'Admin@2024!',
        role: 'admin',
        emailVerified: true,
        phoneNumber: '9876543210'
      },
      {
        name: 'Hostel Warden',
        email: 'warden@hostelhaven.com',
        password: 'Warden@2024!',
        role: 'warden',
        emailVerified: true,
        phoneNumber: '9876543211'
      }
    ];

    for (const userData of testUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Created ${user.role}: ${user.email}`);
    }

    // Test login for admin
    console.log('\n🔐 Testing admin login...');
    const adminUser = await User.findOne({ email: 'admin@hostelhaven.com' }).select('+password');
    
    if (adminUser) {
      console.log('✅ Admin user found');
      const passwordMatch = await adminUser.comparePassword('Admin@2024!');
      console.log(`🔑 Password comparison result: ${passwordMatch}`);
      
      if (passwordMatch) {
        console.log('🎉 LOGIN TEST SUCCESSFUL!');
      } else {
        console.log('❌ LOGIN TEST FAILED - Password mismatch');
      }
    } else {
      console.log('❌ Admin user not found');
    }

    console.log('\n📋 Final Test Credentials:');
    console.log('==========================================');
    console.log('🔑 ADMIN LOGIN:');
    console.log('   Email: admin@hostelhaven.com');
    console.log('   Password: Admin@2024!');
    console.log('');
    console.log('🔑 WARDEN LOGIN:');
    console.log('   Email: warden@hostelhaven.com');
    console.log('   Password: Warden@2024!');
    console.log('==========================================');

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📝 MongoDB connection closed');
    process.exit(0);
  }
};

testLogin();
