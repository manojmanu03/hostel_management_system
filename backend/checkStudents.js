require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

async function checkStudents() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const students = await User.find({ role: 'student' });
    console.log(`Found ${students.length} student users:`);
    
    students.slice(0, 5).forEach((student, index) => {
      console.log(`${index + 1}. Email: ${student.email} | Name: ${student.name}`);
    });
    
    console.log('\nAll students use password: student123');
    
    // Try to create a simple test student if none exist
    if (students.length === 0) {
      console.log('No students found. Creating test student...');
      const testStudent = new User({
        name: 'Test Student',
        email: 'student@test.com',
        password: 'student123',
        role: 'student',
        studentId: 'TEST001',
        phoneNumber: '1234567890',
        year: 2,
        branch: 'CSE',
        college: 'Test College'
      });
      
      await testStudent.save();
      console.log('Test student created: student@test.com / student123');
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

checkStudents();
