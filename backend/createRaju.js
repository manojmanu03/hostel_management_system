const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Connect to MongoDB
mongoose.connect('mongodb+srv://raajjadhav:raaj123@cluster0.wd4ug.mongodb.net/hostel-management?retryWrites=true&w=majority&appName=Cluster0')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Connection error:', err));

// User schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'warden', 'student'], default: 'student' },
  studentId: String,
  phoneNumber: String,
  year: Number,
  branch: String,
  college: String,
  roomNumber: Number
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

const User = mongoose.model('User', userSchema);

async function createRaju() {
  try {
    // Check if Raju already exists
    const existing = await User.findOne({ email: 'raju@hostel.com' });
    if (existing) {
      console.log('✅ Raju already exists!');
      console.log('Name:', existing.name);
      console.log('Email:', existing.email);
      console.log('Room:', existing.roomNumber);
      console.log('Password: student123');
      return;
    }

    // Create Raju
    const raju = new User({
      name: 'Raju',
      email: 'raju@hostel.com',
      password: 'student123',
      role: 'student',
      studentId: 'STU2024013',
      phoneNumber: '9876543213',
      year: 3,
      branch: 'CSE',
      college: 'Engineering College',
      roomNumber: 13
    });

    await raju.save();
    console.log('✅ Raju created successfully!');
    console.log('Name: Raju');
    console.log('Email: raju@hostel.com');
    console.log('Password: student123');
    console.log('Room: 13');
    console.log('Student ID: STU2024013');

  } catch (error) {
    console.error('Error creating Raju:', error);
  } finally {
    mongoose.connection.close();
  }
}

createRaju();
