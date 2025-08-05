require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect(process.env.MONGODB_URI)
.then(async () => {
  console.log('Connected to MongoDB');
  
  // Check if student already exists
  const existingStudent = await User.findOne({ email: 'student@hostel.com' });
  
  if (existingStudent) {
    console.log('Student already exists!');
    console.log('Email: student@hostel.com');
    console.log('Password: student123');
    return;
  }
  
  // Create new student
  const student = await User.create({
    name: 'Test Student',
    email: 'student@hostel.com',
    password: 'student123',
    role: 'student',
    studentId: 'STU2024001',
    phoneNumber: '9876543210',
    year: 2,
    branch: 'CSE',
    college: 'Engineering College'
  });
  
  console.log('✅ Student created successfully!');
  console.log('Email: student@hostel.com');
  console.log('Password: student123');
  console.log('Role: student');
  
})
.catch(err => console.error('Error:', err))
.finally(() => mongoose.connection.close());
