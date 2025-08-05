const User = require('../models/User');
const Room = require('../models/Room');

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Private/Admin
 */
exports.getUsers = async (req, res, next) => {
  try {
    // Get query parameters for filtering
    const { role, year, branch, college, roomNumber, unassigned } = req.query;
    
    // Build filter object
    const filter = {};
    if (role) filter.role = role;
    if (year) filter.year = year;
    if (branch) filter.branch = branch;
    if (college) filter.college = college;
    
    // Handle roomNumber filter specially
    if (unassigned === 'true' || roomNumber === 'null') {
      filter.roomNumber = { $exists: false }; // Find users with no room assigned
    } else if (roomNumber === 'undefined') {
      filter.roomNumber = { $exists: false }; // Another way to find users with no room
    } else if (roomNumber) {
      // Convert to number if it's a valid number
      const roomNum = parseInt(roomNumber);
      if (!isNaN(roomNum)) {
        filter.roomNumber = roomNum; // Find users with specific room number
      }
    }
    
    const users = await User.find(filter).sort('name');
    
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single user
 * @route   GET /api/users/:id
 * @access  Private/Admin
 */
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found with id of ${req.params.id}`
      });
    }
    
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create user
 * @route   POST /api/users
 * @access  Private/Admin
 */
exports.createUser = async (req, res, next) => {
  try {
    // Check if user with email already exists
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }
    
    // Validate required fields for student role
    if (req.body.role === 'student') {
      if (!req.body.college) {
        return res.status(400).json({
          success: false,
          message: 'College name is required for students'
        });
      }
      
      if (!req.body.phoneNumber) {
        return res.status(400).json({
          success: false,
          message: 'Phone number is required for students'
        });
      }
      
      // Validate phone number format
      if (!/^\d{10}$/.test(req.body.phoneNumber)) {
        return res.status(400).json({
          success: false,
          message: 'Phone number must be 10 digits without spaces or dashes'
        });
      }
      
      // If creating a student with a room number, check if room exists and has capacity
      if (req.body.roomNumber) {
        const room = await Room.findOne({ roomNumber: req.body.roomNumber });
        
        if (!room) {
          return res.status(404).json({
            success: false,
            message: `Room not found with number ${req.body.roomNumber}`
          });
        }
        
        if (room.specialPurpose) {
          return res.status(400).json({
            success: false,
            message: `Room ${req.body.roomNumber} is a special purpose room and cannot be assigned to students`
          });
        }
        
        if (!room.isAvailable()) {
          return res.status(400).json({
            success: false,
            message: `Room ${req.body.roomNumber} is at full capacity`
          });
        }
      }
    }
    
    const user = await User.create(req.body);
    
    // If student was created with a room number, update the room
    if (user.role === 'student' && user.roomNumber) {
      await Room.findOneAndUpdate(
        { roomNumber: user.roomNumber },
        { 
          $push: { students: user._id },
          $inc: { currentOccupancy: 1 }
        }
      );
    }
    
    res.status(201).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user
 * @route   PUT /api/users/:id
 * @access  Private/Admin
 */
exports.updateUser = async (req, res, next) => {
  try {
    // Find user
    let user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found with id of ${req.params.id}`
      });
    }
    
    // Validate required fields for student role
    if (user.role === 'student') {
      if (req.body.role === 'student' && !req.body.college) {
        return res.status(400).json({
          success: false,
          message: 'College name is required for students'
        });
      }
      
      if (req.body.role === 'student' && !req.body.phoneNumber) {
        return res.status(400).json({
          success: false,
          message: 'Phone number is required for students'
        });
      }
      
      // Validate phone number format if provided
      if (req.body.role === 'student' && req.body.phoneNumber && !/^\d{10}$/.test(req.body.phoneNumber)) {
        return res.status(400).json({
          success: false,
          message: 'Phone number must be 10 digits without spaces or dashes'
        });
      }
      
      // Check if room assignment is changing for a student
      if (req.body.roomNumber && user.roomNumber !== req.body.roomNumber) {
        // Remove from old room if exists
        if (user.roomNumber) {
          await Room.findOneAndUpdate(
            { roomNumber: user.roomNumber },
            { 
              $pull: { students: user._id },
              $inc: { currentOccupancy: -1 }
            }
          );
        }
      
        // Check if new room exists and has capacity
        const newRoom = await Room.findOne({ roomNumber: req.body.roomNumber });
        
        if (!newRoom) {
          return res.status(404).json({
            success: false,
            message: `Room not found with number ${req.body.roomNumber}`
          });
        }
        
        if (newRoom.specialPurpose) {
          return res.status(400).json({
            success: false,
            message: `Room ${req.body.roomNumber} is a special purpose room and cannot be assigned to students`
          });
        }
        
        if (!newRoom.isAvailable()) {
          return res.status(400).json({
            success: false,
            message: `Room ${req.body.roomNumber} is at full capacity`
          });
        }
        
        // Add to new room
        await Room.findOneAndUpdate(
          { roomNumber: req.body.roomNumber },
          { 
            $push: { students: user._id },
            $inc: { currentOccupancy: 1 }
          }
        );
      }
    }
    
    // Update user
    user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    
    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete user
 * @route   DELETE /api/users/:id
 * @access  Private/Admin
 */
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: `User not found with id of ${req.params.id}`
      });
    }
    
    // If deleting a student with a room assignment, update the room
    if (user.role === 'student' && user.roomNumber) {
      await Room.findOneAndUpdate(
        { roomNumber: user.roomNumber },
        { 
          $pull: { students: user._id },
          $inc: { currentOccupancy: -1 }
        }
      );
    }
    
    await User.findByIdAndDelete(req.params.id);
    
    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};