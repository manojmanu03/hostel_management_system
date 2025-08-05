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

async function createStudent() {
  try {
    // Check if student already exists
    const existing = await User.findOne({ email: 'student@hostel.com' });
    if (existing) {
      console.log('✅ Student already exists!');
      console.log('Email: student@hostel.com');
      console.log('Password: student123');
      return;
    }

    // Create new student
    const student = new User({
      name: 'Test Student',
      email: 'student@hostel.com',
      password: 'student123',
      role: 'student',
      studentId: 'STU2024001',
      phoneNumber: '9876543210',
      year: 2,
      branch: 'CSE',
      college: 'Engineering College',
      roomNumber: 1
    });

    await student.save();
    console.log('✅ Student created successfully!');
    console.log('Email: student@hostel.com');
    console.log('Password: student123');
    console.log('Role: student');

  } catch (error) {
    console.error('Error creating student:', error);
  } finally {
    mongoose.connection.close();
  }
}

createStudent();
