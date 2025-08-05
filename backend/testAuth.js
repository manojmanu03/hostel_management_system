require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const testAuthentication = async () => {
  try {
    console.log('🚀 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected successfully');

    // Test credentials
    const testEmail = 'admin@hostelhaven.com';
    const testPassword = 'Admin@2024!';

    console.log('\n🔍 Checking if users exist in database...');
    const allUsers = await User.find({}).select('+password');
    console.log(`📊 Total users in database: ${allUsers.length}`);
    
    for (const user of allUsers) {
      console.log(`👤 User: ${user.email} | Role: ${user.role} | EmailVerified: ${user.emailVerified}`);
    }

    console.log('\n🔐 Testing authentication for admin user...');
    
    // Find the admin user
    const adminUser = await User.findOne({ email: testEmail }).select('+password +loginAttempts +lockUntil +accountLocked +emailVerified');
    
    if (!adminUser) {
      console.log('❌ Admin user not found in database');
      
      // Create admin user manually
      console.log('🔧 Creating admin user manually...');
      const newAdmin = await User.create({
        name: 'System Administrator',
        email: 'admin@hostelhaven.com',
        password: 'Admin@2024!',
        role: 'admin',
        emailVerified: true,
        phoneNumber: '9876543210'
      });
      console.log('✅ Admin user created successfully');
      
      // Test login with new user
      const loginTest = await newAdmin.comparePassword('Admin@2024!');
      console.log(`🔑 Password comparison result: ${loginTest}`);
      
    } else {
      console.log('✅ Admin user found in database');
      console.log(`📧 Email: ${adminUser.email}`);
      console.log(`🔒 Email Verified: ${adminUser.emailVerified}`);
      console.log(`🔐 Account Locked: ${adminUser.isLocked}`);
      console.log(`🔢 Login Attempts: ${adminUser.loginAttempts}`);
      
      // Test password comparison
      console.log('\n🔑 Testing password comparison...');
      const isPasswordCorrect = await adminUser.comparePassword(testPassword);
      console.log(`Password "${testPassword}" matches: ${isPasswordCorrect}`);
      
      // Test with wrong password
      const isWrongPassword = await adminUser.comparePassword('wrongpassword');
      console.log(`Wrong password matches: ${isWrongPassword}`);
    }

  } catch (error) {
    console.error('❌ Authentication test failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📝 MongoDB connection closed');
    process.exit(0);
  }
};

// Run the test
testAuthentication();
