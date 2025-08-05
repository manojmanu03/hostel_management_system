const mongoose = require('mongoose');
require('dotenv').config();

const fixDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Get the placements collection directly
    const db = mongoose.connection.db;
    const collection = db.collection('placements');

    // Drop the entire placements collection to start fresh
    try {
      await collection.drop();
      console.log('Dropped placements collection');
    } catch (error) {
      if (error.code === 26) {
        console.log('Placements collection does not exist');
      } else {
        console.log('Error dropping collection:', error.message);
      }
    }

    console.log('Database fix completed successfully');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error during database fix:', error);
    process.exit(1);
  }
};

fixDatabase();
