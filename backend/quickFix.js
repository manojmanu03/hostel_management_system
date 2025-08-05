require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const quickFix = async () => {
  try {
    console.log('🚀 Quick Fix: Creating working test users...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected');

    // Direct database insertion bypassing model validation
    const usersCollection = mongoose.connection.db.collection('users');
    
    // Clear existing users
    await usersCollection.deleteMany({});
    console.log('🗑️ Cleared existing users');

    // Hash passwords manually
    const adminPassword = await bcrypt.hash('admin123', 12);
    const wardenPassword = await bcrypt.hash('warden123', 12);

    // Insert users directly
    const users = [
      {
        name: 'Admin User',
        email: 'admin@test.com',
        password: adminPassword,
        role: 'admin',
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        loginAttempts: 0,
        accountLocked: false
      },
      {
        name: 'Warden User', 
        email: 'warden@test.com',
        password: wardenPassword,
        role: 'warden',
        emailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date(),
        loginAttempts: 0,
        accountLocked: false
      }
    ];

    await usersCollection.insertMany(users);
    console.log('✅ Users inserted directly into database');

    // Verify users exist
    const adminUser = await usersCollection.findOne({ email: 'admin@test.com' });
    const wardenUser = await usersCollection.findOne({ email: 'warden@test.com' });
    
    console.log('✅ Admin user created:', adminUser ? 'Yes' : 'No');
    console.log('✅ Warden user created:', wardenUser ? 'Yes' : 'No');

    // Test password comparison
    const adminPasswordMatch = await bcrypt.compare('admin123', adminUser.password);
    console.log('🔑 Admin password test:', adminPasswordMatch ? 'PASS' : 'FAIL');

    console.log('\n🎉 QUICK FIX COMPLETE!');
    console.log('\n📋 WORKING CREDENTIALS:');
    console.log('==========================================');
    console.log('🔑 ADMIN LOGIN:');
    console.log('   Email: admin@test.com');
    console.log('   Password: admin123');
    console.log('');
    console.log('🔑 WARDEN LOGIN:');
    console.log('   Email: warden@test.com');
    console.log('   Password: warden123');
    console.log('==========================================');
    console.log('\n✨ These credentials should work immediately!');

  } catch (error) {
    console.error('❌ Quick fix failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📝 MongoDB connection closed');
    process.exit(0);
  }
};

quickFix();
