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

async function addRoommates() {
  try {
    const roommates = [
      {
        name: 'Amit Kumar',
        email: 'amit@hostel.com',
        password: 'student123',
        role: 'student',
        studentId: 'STU2024014',
        phoneNumber: '9876543214',
        year: 2,
        branch: 'ECE',
        college: 'Engineering College',
        roomNumber: 13
      },
      {
        name: 'Rohit Sharma',
        email: 'rohit@hostel.com',
        password: 'student123',
        role: 'student',
        studentId: 'STU2024015',
        phoneNumber: '9876543215',
        year: 3,
        branch: 'ME',
        college: 'Engineering College',
        roomNumber: 13
      }
    ];

    for (const roommateData of roommates) {
      const existing = await User.findOne({ email: roommateData.email });
      if (!existing) {
        const roommate = new User(roommateData);
        await roommate.save();
        console.log(`✅ Created roommate: ${roommateData.name} (${roommateData.email})`);
      } else {
        console.log(`⚠️ Roommate already exists: ${roommateData.name} (${roommateData.email})`);
      }
    }

    console.log('\n🏠 Room 13 now has the following students:');
    const room13Students = await User.find({ roomNumber: 13, role: 'student' });
    room13Students.forEach(student => {
      console.log(`- ${student.name} (${student.email}) - ${student.branch} ${student.year}${student.year === 1 ? 'st' : student.year === 2 ? 'nd' : student.year === 3 ? 'rd' : 'th'} Year`);
    });

  } catch (error) {
    console.error('Error adding roommates:', error);
  } finally {
    mongoose.connection.close();
  }
}

addRoommates();
