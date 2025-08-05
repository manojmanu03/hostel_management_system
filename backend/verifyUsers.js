require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const verifyUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    const users = await User.find({}, 'name email role emailVerified');
    console.log('\n📋 Users in database:');
    console.log('==========================================');
    
    if (users.length === 0) {
      console.log('❌ No users found in database');
    } else {
      users.forEach(user => {
        console.log(`- ${user.role.toUpperCase()}: ${user.email} (verified: ${user.emailVerified})`);
      });
      console.log(`\nTotal users: ${users.length}`);
    }
    
    // Test admin login credentials
    console.log('\n🔐 Testing admin password...');
    const admin = await User.findOne({ email: 'admin@hostelhaven.com' }).select('+password');
    if (admin) {
      const bcrypt = require('bcryptjs');
      const isMatch = await bcrypt.compare('Admin@2024!', admin.password);
      console.log(`Admin password test: ${isMatch ? '✅ PASS' : '❌ FAIL'}`);
    } else {
      console.log('❌ Admin user not found');
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('\n📝 Connection closed');
    process.exit(0);
  }
};

verifyUsers();
