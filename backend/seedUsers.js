require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

// Clean test credentials with simple, reliable passwords
const testUsers = [
  {
    name: 'System Administrator',
    email: 'admin@hostelhaven.com',
    password: 'Admin@123!', // Simple reliable password
    role: 'admin',
    emailVerified: true
  },
  {
    name: 'Hostel Warden',
    email: 'warden@hostelhaven.com', 
    password: 'Warden@123!', // Simple reliable password
    role: 'warden',
    emailVerified: true
  },
  {
    name: 'Test Student',
    email: 'student@hostelhaven.com',
    password: 'Student@123!', // Simple reliable password
    role: 'student',
    emailVerified: true,
    studentId: 'HMS2024001',
    year: 2,
    branch: 'Computer Science',
    college: 'Hostel Haven University',
    roomNumber: 101,
    phoneNumber: '9876543212'
  }
];

const seedUsers = async () => {
  try {
    console.log('🚀 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected successfully');

    console.log('🗑️ Clearing existing users...');
    await User.deleteMany({});
    console.log('✅ Existing users cleared');

    console.log('👥 Creating test users...');
    for (const userData of testUsers) {
      try {
        console.log(`Creating ${userData.role} user: ${userData.email}`);
        
        // Create user with proper error handling
        const user = new User(userData);
        await user.save();
        
        console.log(`✅ Created ${user.role}: ${user.email}`);
        
        // Verify the user was created and password was hashed
        const createdUser = await User.findOne({ email: userData.email }).select('+password');
        if (createdUser && createdUser.password !== userData.password) {
          console.log(`✅ Password properly hashed for ${userData.email}`);
        } else {
          console.log(`⚠️  Password may not be hashed for ${userData.email}`);
        }
        
      } catch (error) {
        console.error(`❌ Error creating ${userData.role} user:`, error.message);
        if (error.errors) {
          Object.keys(error.errors).forEach(key => {
            console.error(`   - ${key}: ${error.errors[key].message}`);
          });
        }
      }
    }

    console.log('\n🎉 Database seeding completed successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('==========================================');
    console.log('🔑 ADMIN LOGIN:');
    console.log('   Email: admin@hostelhaven.com');
    console.log('   Password: Admin@123!');
    console.log('');
    console.log('🔑 WARDEN LOGIN:');
    console.log('   Email: warden@hostelhaven.com');
    console.log('   Password: Warden@123!');
    console.log('');
    console.log('🔑 STUDENT LOGIN:');
    console.log('   Email: student@hostelhaven.com');
    console.log('   Password: Student@123!');
    console.log('==========================================');
    console.log('\n✨ All users are email-verified and ready to login!');

  } catch (error) {
    console.error('❌ Database seeding failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📝 MongoDB connection closed');
    process.exit(0);
  }
};

// Run the seeding script
seedUsers();
