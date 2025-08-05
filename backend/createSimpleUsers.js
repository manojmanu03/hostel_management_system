require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Simple user schema for testing
const simpleUserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['admin', 'warden', 'student'], default: 'student' },
  emailVerified: { type: Boolean, default: true }
});

// Simple password comparison method
simpleUserSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Hash password before saving
simpleUserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

const SimpleUser = mongoose.model('SimpleUser', simpleUserSchema);

const createSimpleUsers = async () => {
  try {
    console.log('🚀 Creating simple test users...');
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected');

    // Clear existing simple users
    await SimpleUser.deleteMany({});

    // Create simple test users
    const users = [
      {
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'admin123',
        role: 'admin',
        emailVerified: true
      },
      {
        name: 'Warden User',
        email: 'warden@test.com',
        password: 'warden123',
        role: 'warden',
        emailVerified: true
      }
    ];

    for (const userData of users) {
      const user = new SimpleUser(userData);
      await user.save();
      console.log(`✅ Created ${user.role}: ${user.email} | Password: ${userData.password}`);
    }

    // Test login
    console.log('\n🔐 Testing simple authentication...');
    const testUser = await SimpleUser.findOne({ email: 'admin@test.com' });
    const isMatch = await testUser.comparePassword('admin123');
    console.log(`🔑 Password test result: ${isMatch}`);

    console.log('\n📋 SIMPLE TEST CREDENTIALS:');
    console.log('==========================================');
    console.log('🔑 ADMIN LOGIN:');
    console.log('   Email: admin@test.com');
    console.log('   Password: admin123');
    console.log('');
    console.log('🔑 WARDEN LOGIN:');
    console.log('   Email: warden@test.com');
    console.log('   Password: warden123');
    console.log('==========================================');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('📝 MongoDB connection closed');
    process.exit(0);
  }
};

createSimpleUsers();
