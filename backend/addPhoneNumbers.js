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

async function addPhoneNumbers() {
  try {
    // Get all students without phone numbers
    const students = await User.find({ 
      role: 'student',
      $or: [
        { phoneNumber: { $exists: false } },
        { phoneNumber: null },
        { phoneNumber: '' }
      ]
    });

    console.log(`Found ${students.length} students without phone numbers`);

    // Add phone numbers to students
    const phoneNumbers = [
      '9876543210', '9876543211', '9876543212', '9876543213', '9876543214',
      '9876543215', '9876543216', '9876543217', '9876543218', '9876543219',
      '9876543220', '9876543221', '9876543222', '9876543223', '9876543224'
    ];

    for (let i = 0; i < students.length; i++) {
      const student = students[i];
      const phoneNumber = phoneNumbers[i % phoneNumbers.length];
      
      await User.findByIdAndUpdate(student._id, {
        phoneNumber: phoneNumber
      });
      
      console.log(`✅ Updated ${student.name} (${student.email}) - Phone: ${phoneNumber}`);
    }

    console.log('\n📱 All students now have phone numbers!');
    
    // Show room 2 students specifically
    console.log('\nRoom 2 students with phone numbers:');
    const room2Students = await User.find({ roomNumber: 2, role: 'student' });
    room2Students.forEach(student => {
      console.log(`${student.name} - Phone: ${student.phoneNumber}`);
    });

  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.connection.close();
  }
}

addPhoneNumbers();
