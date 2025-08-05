const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb+srv://raajjadhav:raaj123@cluster0.wd4ug.mongodb.net/hostel-management?retryWrites=true&w=majority&appName=Cluster0')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Connection error:', err));

// User schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phoneNumber: String,
  studentId: String,
  roomNumber: Number,
  role: String
});

const User = mongoose.model('User', userSchema);

async function checkPhoneNumbers() {
  try {
    const students = await User.find({ role: 'student' });
    console.log('Students and their phone numbers:');
    console.log('=====================================');
    
    students.forEach(student => {
      console.log(`Name: ${student.name}`);
      console.log(`Email: ${student.email}`);
      console.log(`Phone: ${student.phoneNumber || 'NOT SET'}`);
      console.log(`Room: ${student.roomNumber || 'NOT ASSIGNED'}`);
      console.log('---');
    });

    // Check specifically room 2 students
    console.log('\nRoom 2 students:');
    const room2Students = await User.find({ roomNumber: 2, role: 'student' });
    room2Students.forEach(student => {
      console.log(`${student.name} - Phone: ${student.phoneNumber || 'MISSING'}`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkPhoneNumbers();
