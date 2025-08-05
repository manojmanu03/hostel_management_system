const mongoose = require('mongoose');
require('dotenv').config();

const cleanupIndexes = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Get the placements collection
    const db = mongoose.connection.db;
    const collection = db.collection('placements');

    // List current indexes
    const indexes = await collection.indexes();
    console.log('Current indexes:', indexes);

    // Drop the student index if it exists
    try {
      await collection.dropIndex('student_1');
      console.log('Successfully dropped student_1 index');
    } catch (error) {
      if (error.code === 27) {
        console.log('student_1 index does not exist');
      } else {
        console.log('Error dropping student_1 index:', error.message);
      }
    }

    // List indexes after cleanup
    const newIndexes = await collection.indexes();
    console.log('Indexes after cleanup:', newIndexes);

    console.log('Database cleanup completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error during cleanup:', error);
    process.exit(1);
  }
};

cleanupIndexes();
