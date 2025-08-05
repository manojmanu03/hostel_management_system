import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const ManageRooms = () => {
  // eslint-disable-next-line no-unused-vars
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // View management states
  const [currentView, setCurrentView] = useState('rooms'); // 'rooms', 'addRoom', 'assignStudents'
  const [students, setStudents] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [availableStudents, setAvailableStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPurpose, setFilterPurpose] = useState('all');
  const [filterOccupancy, setFilterOccupancy] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    capacity: 6,
    specialPurpose: false,
    purpose: 'Regular'
  });
  
  // Student edit state
  const [showStudentEditForm, setShowStudentEditForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentFormData, setStudentFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    year: '',
    branch: '',
    phoneNumber: '',
    college: ''
  });

  // Student details modal state
  const [showStudentDetails, setShowStudentDetails] = useState(false);
  const [viewingStudent, setViewingStudent] = useState(null);

  // Room purposes for filtering and form
  const roomPurposes = [
    { value: 'all', label: 'All Purposes' },
    { value: 'Regular', label: 'Regular' },
    { value: 'Cooking Staff Room', label: 'Cooking Staff Room' },
    { value: 'Digital Lab 1', label: 'Digital Lab 1' },
    { value: 'Book Library', label: 'Book Library' },
    { value: 'Warden Office', label: 'Warden Office' },
    { value: 'Store Room', label: 'Store Room' },
    { value: 'Digital Lab 2', label: 'Digital Lab 2' }
  ];

  // Occupancy statuses for filtering
  const occupancyStatuses = [
    { value: 'all', label: 'All Occupancy' },
    { value: 'empty', label: 'Empty' },
    { value: 'partial', label: 'Partially Filled' },
    { value: 'full', label: 'Full' }
  ];

  useEffect(() => {
    fetchRooms();
    fetchAvailableStudents();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/rooms');
      setRooms(response.data.data);
    } catch (err) {
      console.error('Error fetching rooms:', err);
      setError('Failed to load rooms. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const fetchAvailableStudents = async () => {
    try {
      // Get students without room assignments
      const response = await api.get('/api/users?role=student&unassigned=true');
      setAvailableStudents(response.data.data);
    } catch (err) {
      console.error('Error fetching available students:', err);
      setActionError('Failed to load available students. Please try again.');
    }
  };

  const fetchRoomStudents = async (roomId) => {
    try {
      const response = await api.get(`/api/rooms/${roomId}`);
      if (response.data.data.students && response.data.data.students.length > 0) {
        // Get detailed student information including phone numbers
        const studentsResponse = await api.get(`/api/users?role=student&_id=${response.data.data.students.join(',')}`);
        setStudents(studentsResponse.data.data);
      } else {
        setStudents([]);
      }
    } catch (err) {
      console.error('Error fetching room students:', err);
      setActionError('Failed to load students in this room.');
    }
  };

  const handleViewRoom = async (roomId) => {
    try {
      const response = await api.get(`/api/rooms/${roomId}`);
      setSelectedRoom(response.data.data);
      fetchRoomStudents(roomId);
      setActionError(null);
      setActionSuccess(null);
    } catch (err) {
      console.error('Error fetching room details:', err);
      setActionError('Failed to load room details. Please try again.');
    }
  };

  const handleRemoveStudent = async (studentId) => {
    if (!selectedRoom) return;

    if (!window.confirm('Are you sure you want to remove this student from the room?')) {
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      await api.delete(`/api/rooms/number/${selectedRoom.roomNumber}/remove/${studentId}`);
      setActionSuccess('Student removed from room successfully');
      
      // Close student details modal if open
      if (showStudentDetails) {
        setShowStudentDetails(false);
      }
      
      // Refresh data
      fetchRooms();
      fetchAvailableStudents();
      if (selectedRoom) {
        handleViewRoom(selectedRoom._id);
      }
    } catch (err) {
      console.error('Error removing student:', err);
      setActionError(err.response?.data?.message || 'Failed to remove student. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteStudent = async (student) => {
    if (!student) return;

    const confirmMessage = `Are you sure you want to PERMANENTLY DELETE ${student.name} from the database?\n\nThis action cannot be undone and will:\n- Remove the student from the database\n- Remove them from their assigned room\n- Delete all their data\n\nType "DELETE" to confirm:`;
    
    const userInput = window.prompt(confirmMessage);
    if (userInput !== 'DELETE') {
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      // Delete student from database using the user ID
      await api.delete(`/api/users/${student._id}`);
      setActionSuccess(`Student ${student.name} has been permanently deleted from the database`);
      
      // Close student details modal if open
      if (showStudentDetails) {
        setShowStudentDetails(false);
      }
      
      // Refresh data
      await fetchRooms();
      await fetchAvailableStudents();
      if (selectedRoom) {
        await handleViewRoom(selectedRoom._id);
      }
    } catch (err) {
      console.error('Error deleting student:', err);
      setActionError(err.response?.data?.message || 'Failed to delete student. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleAssignStudent = async (student) => {
    if (!selectedRoom) {
      setActionError('Please select a room first');
      return;
    }

    if (!student || !student.studentId) {
      setActionError('Invalid student data');
      return;
    }

    console.log('Assigning student:', student);
    console.log('To room:', selectedRoom);
    console.log('Student ID for assignment:', student.studentId);

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      // Use studentId field for assignment as expected by backend
      const assignmentUrl = `/api/rooms/number/${selectedRoom.roomNumber}/assign/${student.studentId}`;
      console.log('Assignment API URL:', assignmentUrl);
      
      const response = await api.post(assignmentUrl);
      console.log('Assignment response:', response.data);
      
      setActionSuccess(`Student ${student.name} assigned to room ${selectedRoom.roomNumber} successfully`);
      
      // Refresh data to get updated room and student information
      await fetchRooms();
      await fetchAvailableStudents();
      
      // Update selected room data with fresh data from server
      const updatedRooms = await api.get('/api/rooms');
      const updatedRoom = updatedRooms.data.data.find(r => r._id === selectedRoom._id);
      if (updatedRoom) {
        setSelectedRoom(updatedRoom);
        console.log('Updated selected room:', updatedRoom);
      }
    } catch (err) {
      console.error('Error assigning student:', err);
      console.error('Error response:', err.response?.data);
      const errorMessage = err.response?.data?.message || 'Failed to assign student. Please try again.';
      setActionError(errorMessage);
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setStudentFormData({
      name: student.name,
      email: student.email,
      studentId: student.studentId,
      year: student.year,
      branch: student.branch,
      college: student.college
    });
    setShowStudentEditForm(true);
  };

  const handleViewStudentDetails = (student) => {
    setViewingStudent(student);
    setShowStudentDetails(true);
  };

  const handleStudentFormChange = (e) => {
    const { name, value } = e.target;
    setStudentFormData({
      ...studentFormData,
      [name]: name === 'year' ? (value ? parseInt(value) : '') : value
    });
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    if (!editingStudent) return;

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      await api.put(`/api/users/${editingStudent._id}`, studentFormData);
      setActionSuccess('Student details updated successfully');
      
      // Refresh data
      if (selectedRoom) {
        handleViewRoom(selectedRoom._id);
      }
      
      // Reset form
      setShowStudentEditForm(false);
      setEditingStudent(null);
    } catch (err) {
      console.error('Error updating student:', err);
      setActionError(err.response?.data?.message || 'Failed to update student details. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      await api.post('/api/rooms', formData);
      setActionSuccess('Room created successfully');
      
      // Refresh data and reset form
      fetchRooms();
      setShowForm(false);
      setFormData({
        roomNumber: '',
        capacity: 6,
        specialPurpose: false,
        purpose: 'Regular'
      });
    } catch (err) {
      console.error('Error creating room:', err);
      setActionError(err.response?.data?.message || 'Failed to create room. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteRoom = async (roomId) => {
    if (!window.confirm('Are you sure you want to delete this room? This will remove all student assignments.')) {
      return;
    }

    setActionLoading(true);
    setActionError(null);
    setActionSuccess(null);

    try {
      await api.delete(`/api/rooms/${roomId}`);
      setActionSuccess('Room deleted successfully');
      
      // Refresh data
      fetchRooms();
      if (selectedRoom && selectedRoom._id === roomId) {
        setSelectedRoom(null);
      }
    } catch (err) {
      console.error('Error deleting room:', err);
      setActionError(err.response?.data?.message || 'Failed to delete room. Please try again.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Filter rooms based on search term and filters
  const filteredRooms = rooms.filter(room => {
    // Filter by search term
    const matchesSearch = room.roomNumber.toString().includes(searchTerm) || 
                         room.purpose.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filter by purpose
    const matchesPurpose = filterPurpose === 'all' || room.purpose === filterPurpose;
    
    // Filter by occupancy
    let matchesOccupancy = true;
    if (filterOccupancy !== 'all') {
      if (filterOccupancy === 'empty') {
        matchesOccupancy = room.currentOccupancy === 0;
      } else if (filterOccupancy === 'full') {
        matchesOccupancy = room.currentOccupancy === room.capacity;
      } else if (filterOccupancy === 'partial') {
        matchesOccupancy = room.currentOccupancy > 0 && room.currentOccupancy < room.capacity;
      }
    }
    
    return matchesSearch && matchesPurpose && matchesOccupancy;
  });

  if (loading && rooms.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error && rooms.length === 0) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with navigation buttons */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">Manage Rooms</h2>
            <p className="text-gray-600">Add, edit, and manage hostel rooms and student assignments</p>
          </div>
        </div>
        
        {/* Navigation buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setCurrentView('addRoom')}
            className={`inline-flex items-center px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200 ${
              currentView === 'addRoom' 
                ? 'bg-green-700 text-white ring-green-500' 
                : 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
            }`}
          >
            <i className="fas fa-plus-circle mr-2"></i>
            Add Room
          </button>
          
          <button
            onClick={() => {
              setCurrentView('assignStudents');
              // Force refresh data when switching to assign students
              fetchRooms();
              fetchAvailableStudents();
            }}
            className={`inline-flex items-center px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200 ${
              currentView === 'assignStudents' 
                ? 'bg-blue-700 text-white ring-blue-500' 
                : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500'
            }`}
          >
            <i className="fas fa-user-plus mr-2"></i>
            Assign Students
          </button>
          
          <button
            onClick={() => setCurrentView('rooms')}
            className={`inline-flex items-center px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-200 ${
              currentView === 'rooms' 
                ? 'bg-gray-700 text-white ring-gray-500' 
                : 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500'
            }`}
          >
            <i className="fas fa-list mr-2"></i>
            View Rooms
          </button>
          
          <div className="flex-1"></div>
          
          <div className="text-sm text-gray-500 flex items-center">
            <i className="fas fa-info-circle mr-1"></i>
            Total Rooms: {rooms.length}
          </div>
        </div>
      </div>

      {/* Success/Error Messages */}
      {actionSuccess && (
        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <p className="text-green-700">{actionSuccess}</p>
        </div>
      )}

      {actionError && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <p className="text-red-700">{actionError}</p>
        </div>
      )}

      {/* Room Form */}
      {showForm && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Room</h3>
          <form onSubmit={handleCreateRoom}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="roomNumber" className="block text-sm font-medium text-gray-700">Room Number</label>
                <input
                  type="number"
                  id="roomNumber"
                  name="roomNumber"
                  value={formData.roomNumber}
                  onChange={handleChange}
                  required
                  min="1"
                  max="31"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="capacity" className="block text-sm font-medium text-gray-700">Capacity</label>
                <input
                  type="number"
                  id="capacity"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  required
                  min="1"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">Purpose</label>
                <select
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  {roomPurposes.filter(p => p.value !== 'all').map(purpose => (
                    <option key={purpose.value} value={purpose.value}>{purpose.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center h-full pt-6">
                <input
                  type="checkbox"
                  id="specialPurpose"
                  name="specialPurpose"
                  checked={formData.specialPurpose}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="specialPurpose" className="ml-2 block text-sm text-gray-700">
                  Special Purpose Room
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
              >
                {actionLoading ? 'Creating...' : 'Create Room'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Rooms List View */}
      {currentView === 'rooms' && (
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Rooms List */}
          <div className="lg:w-2/3 bg-white shadow rounded-lg overflow-hidden">
          {/* Filters */}
          <div className="p-4 border-b border-gray-200 bg-gray-50">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search by room number or purpose..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <select
                  value={filterPurpose}
                  onChange={(e) => setFilterPurpose(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  {roomPurposes.map(purpose => (
                    <option key={purpose.value} value={purpose.value}>{purpose.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={filterOccupancy}
                  onChange={(e) => setFilterOccupancy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  {occupancyStatuses.map(status => (
                    <option key={status.value} value={status.value}>{status.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Rooms Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Room Number
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Purpose
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Special
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupancy
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRooms.length > 0 ? (
                  filteredRooms.map((room) => (
                    <tr key={room._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {room.roomNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {room.purpose}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {room.specialPurpose ? (
                          <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Yes</span>
                        ) : (
                          <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">No</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center">
                          <span className="mr-2">{room.currentOccupancy}/{room.capacity}</span>
                          {room.currentOccupancy === 0 ? (
                            <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">Empty</span>
                          ) : room.currentOccupancy < room.capacity ? (
                            <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">Partial</span>
                          ) : (
                            <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">Full</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleViewRoom(room._id)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleDeleteRoom(room._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                      No rooms found matching the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Room Details */}
        <div className="lg:w-1/3">
          {/* Student Edit Form */}
          {showStudentEditForm && editingStudent && (
            <div className="bg-white shadow rounded-lg overflow-hidden mb-6">
              <div className="px-4 py-5 sm:px-6 bg-blue-600 text-white flex justify-between items-center">
                <h3 className="text-lg leading-6 font-medium">Edit Student Details</h3>
                <button 
                  onClick={() => {
                    setShowStudentEditForm(false);
                    setEditingStudent(null);
                  }}
                  className="text-white hover:text-gray-200"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="p-6">
                <form onSubmit={handleUpdateStudent} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={studentFormData.name}
                      onChange={handleStudentFormChange}
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={studentFormData.email}
                      onChange={handleStudentFormChange}
                      required
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="studentId" className="block text-sm font-medium text-gray-700">Student ID</label>
                    <input
                      type="text"
                      id="studentId"
                      name="studentId"
                      value={studentFormData.studentId}
                      onChange={handleStudentFormChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="year" className="block text-sm font-medium text-gray-700">Year</label>
                      <input
                        type="number"
                        id="year"
                        name="year"
                        value={studentFormData.year}
                        onChange={handleStudentFormChange}
                        min="1"
                        max="5"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="branch" className="block text-sm font-medium text-gray-700">Branch</label>
                      <input
                        type="text"
                        id="branch"
                        name="branch"
                        value={studentFormData.branch}
                        onChange={handleStudentFormChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="college" className="block text-sm font-medium text-gray-700">College</label>
                    <input
                      type="text"
                      id="college"
                      name="college"
                      value={studentFormData.college}
                      onChange={handleStudentFormChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    />
                  </div>
                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowStudentEditForm(false);
                        setEditingStudent(null);
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={actionLoading}
                      className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
                    >
                      {actionLoading ? 'Updating...' : 'Update Student'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
          
          {selectedRoom ? (
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="px-4 py-5 sm:px-6 bg-primary-600 text-white flex justify-between items-center">
                <h3 className="text-lg leading-6 font-medium">Room {selectedRoom.roomNumber} Details</h3>
                <button
                  onClick={() => {
                    setSelectedRoom(null);
                    setShowStudentEditForm(false);
                    setEditingStudent(null);
                  }}
                  className="text-white hover:text-gray-200"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-sm font-semibold text-gray-700">Purpose</h5>
                    <p className="text-sm text-gray-600">{selectedRoom.purpose}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-gray-700">Special Purpose</h5>
                    <p className="text-sm text-gray-600">{selectedRoom.specialPurpose ? 'Yes' : 'No'}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-gray-700">Capacity</h5>
                    <p className="text-sm text-gray-600">{selectedRoom.capacity}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-gray-700">Current Occupancy</h5>
                    <p className="text-sm text-gray-600">{selectedRoom.currentOccupancy}</p>
                  </div>
                </div>

                {/* Students in Room */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="text-sm font-semibold text-gray-700">Students in Room</h5>
                    <div className="text-xs text-gray-500">
                      {selectedRoom.currentOccupancy}/{selectedRoom.capacity} students
                    </div>
                  </div>
                  
                  {students.filter(student => student.roomNumber === selectedRoom.roomNumber).length > 0 ? (
                    <ul className="divide-y divide-gray-200 border border-gray-200 rounded-md">
                      {students.filter(student => student.roomNumber === selectedRoom.roomNumber).map((student) => (
                        <li key={student._id} className="p-3 cursor-pointer hover:bg-gray-50" onClick={() => handleViewStudentDetails(student)}>
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-medium text-gray-800">{student.name}</p>
                              <p className="text-xs text-gray-500">{student.email}</p>
                              <div className="grid grid-cols-2 gap-x-4 mt-1">
                                {student.studentId && (
                                  <p className="text-xs text-gray-500">ID: {student.studentId}</p>
                                )}
                                {student.phoneNumber && (
                                  <p className="text-xs text-gray-500">Phone: {student.phoneNumber}</p>
                                )}
                                <p className="text-xs text-gray-500 italic">Click for more details</p>
                              </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                              <div className="flex space-x-2">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEditStudent(student);
                                  }}
                                  className="text-blue-600 hover:text-blue-900 flex items-center text-xs"
                                  title="Edit student details"
                                >
                                  <i className="fas fa-edit mr-1"></i>
                                  <span>Edit</span>
                                </button>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveStudent(student.studentId);
                                  }}
                                  className="text-orange-600 hover:text-orange-900 flex items-center text-xs"
                                  title="Remove student from room only"
                                >
                                  <i className="fas fa-user-minus mr-1"></i>
                                  <span>Remove</span>
                                </button>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteStudent(student);
                                }}
                                className="text-red-600 hover:text-red-900 flex items-center text-xs bg-red-50 hover:bg-red-100 px-2 py-1 rounded border border-red-200"
                                title="Permanently delete student from database"
                              >
                                <i className="fas fa-trash mr-1"></i>
                                <span>Delete Forever</span>
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="text-center py-6 border border-dashed border-gray-300 rounded-md">
                      <div className="text-gray-400 mb-2">
                        <i className="fas fa-user-slash text-2xl"></i>
                      </div>
                      <p className="text-sm text-gray-500">No students assigned to this room.</p>
                      {!selectedRoom.specialPurpose && (
                        <p className="text-xs text-gray-400 mt-1">Use the form below to assign students.</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white shadow rounded-lg p-6 text-center">
              <div className="mx-auto h-12 w-12 text-gray-400">
                <i className="fas fa-door-open text-3xl"></i>
              </div>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No room selected</h3>
              <p className="mt-1 text-sm text-gray-500">Select a room from the list to view details.</p>
            </div>
          )}
        </div>
      </div>
      )}

      {/* Student Details Modal */}
      {showStudentDetails && viewingStudent && (
        <div className="fixed inset-0 z-10 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={() => setShowStudentDetails(false)}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-primary-600 px-4 py-3 sm:px-6 flex justify-between items-center">
                <h3 className="text-lg leading-6 font-medium text-white" id="modal-title">
                  Student Details
                </h3>
                <button 
                  onClick={() => setShowStudentDetails(false)}
                  className="text-white hover:text-gray-200"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <div className="mt-2 space-y-4">
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <h4 className="text-lg font-medium text-gray-900 mb-2">{viewingStudent.name}</h4>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-gray-500">Email</p>
                            <p className="text-sm text-gray-900">{viewingStudent.email}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Student ID</p>
                            <p className="text-sm text-gray-900">{viewingStudent.studentId || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Phone Number</p>
                            <p className="text-sm text-gray-900">{viewingStudent.phoneNumber || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Year</p>
                            <p className="text-sm text-gray-900">{viewingStudent.year || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">Branch</p>
                            <p className="text-sm text-gray-900">{viewingStudent.branch || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-500">College</p>
                            <p className="text-sm text-gray-900">{viewingStudent.college || 'N/A'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6">
                <div className="sm:flex sm:flex-row-reverse sm:space-x-reverse sm:space-x-3">
                  <button
                    type="button"
                    onClick={() => handleEditStudent(viewingStudent)}
                    className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:w-auto sm:text-sm"
                  >
                    <i className="fas fa-edit mr-2"></i>
                    Edit Student
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm('Are you sure you want to remove this student from the room?')) {
                        handleRemoveStudent(viewingStudent.studentId);
                        setShowStudentDetails(false);
                      }
                    }}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-orange-600 text-base font-medium text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:mt-0 sm:w-auto sm:text-sm"
                  >
                    <i className="fas fa-user-minus mr-2"></i>
                    Remove from Room
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowStudentDetails(false)}
                    className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 sm:mt-0 sm:w-auto sm:text-sm"
                  >
                    Close
                  </button>
                </div>
                <div className="mt-3 border-t pt-3">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">Danger Zone</p>
                    <button
                      type="button"
                      onClick={() => {
                        handleDeleteStudent(viewingStudent);
                        setShowStudentDetails(false);
                      }}
                      className="inline-flex justify-center rounded-md border border-red-300 shadow-sm px-4 py-2 bg-red-50 text-sm font-medium text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                      <i className="fas fa-trash mr-2"></i>
                      Delete Student Permanently
                    </button>
                    <p className="text-xs text-gray-400 mt-1">This action cannot be undone</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Integrated Add Room View */}
      {currentView === 'addRoom' && (
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Room</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Number
              </label>
              <input
                type="number"
                name="roomNumber"
                value={formData.roomNumber}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., 101"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Capacity
              </label>
              <select
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {[1,2,3,4,5,6,7,8,9,10].map(num => (
                  <option key={num} value={num}>{num} Student{num > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Purpose
              </label>
              <select
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="Regular">Regular</option>
                <option value="Digital Lab">Digital Lab</option>
                <option value="Study Room">Study Room</option> 
                <option value="Library">Library</option>
                <option value="Cooking Staff Room">Cooking Staff Room</option>
                <option value="Warden Office">Warden Office</option>
                <option value="Store Room">Store Room</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="isSpecialPurpose"
                  checked={formData.isSpecialPurpose}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 block text-sm text-gray-700">
                  Special Purpose Room
                </label>
              </div>
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button
                onClick={handleCreateRoom}
                disabled={actionLoading}
                className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
              >
                {actionLoading ? 'Adding...' : 'Add Room'}
              </button>
              <button
                onClick={() => setCurrentView('rooms')}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Integrated Assign Students View */}
      {currentView === 'assignStudents' && (
        <div className="bg-white shadow rounded-lg p-6">
          {/* Debug Info - Remove after testing */}
          {process.env.NODE_ENV === 'development' && (
            <div className="mb-4 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs">
              <strong>Debug Info:</strong> Rooms loaded: {rooms.length}, Selected room: {selectedRoom?.roomNumber || 'None'}
            </div>
          )}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Assign Students to Rooms</h3>
            <button
              onClick={() => {
                fetchRooms();
                fetchAvailableStudents();
                setSelectedRoom(null);
              }}
              className="inline-flex items-center px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              <i className="fas fa-sync-alt mr-1"></i>
              Refresh Data
            </button>
          </div>
          
          {/* Room Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Room
            </label>
            <select
              value={selectedRoom?.roomNumber?.toString() || ''}
              onChange={(e) => {
                const selectedValue = e.target.value;
                console.log('Room dropdown - Selected value:', selectedValue, 'Type:', typeof selectedValue);
                
                if (selectedValue && selectedValue !== '') {
                  // Find room by room number with multiple comparison methods
                  const room = rooms.find(r => {
                    const roomNum = r.roomNumber;
                    const match = roomNum == selectedValue || roomNum.toString() === selectedValue || parseInt(roomNum) === parseInt(selectedValue);
                    console.log(`Comparing room ${roomNum} (${typeof roomNum}) with selected ${selectedValue} (${typeof selectedValue}): ${match}`);
                    return match;
                  });
                  
                  console.log('Room found:', room ? `Room ${room.roomNumber}` : 'None');
                  setSelectedRoom(room || null);
                  
                  // Clear any previous errors when room is selected
                  if (room) {
                    setActionError(null);
                  }
                } else {
                  console.log('No room selected, clearing selection');
                  setSelectedRoom(null);
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">Choose a room...</option>
              {rooms.map(room => (
                <option key={room._id} value={room.roomNumber?.toString()}>
                  Room {room.roomNumber} - {room.currentOccupancy || 0}/{room.capacity} students
                </option>
              ))}
            </select>
          </div>

          {/* Create New Student Section */}
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="text-md font-medium text-blue-800 mb-3">Add New Student</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Student Name"
                value={studentFormData.name || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, name: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={studentFormData.email || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, email: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Student ID"
                value={studentFormData.studentId || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, studentId: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={studentFormData.year || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, year: parseInt(e.target.value) || '' }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
              <input
                type="text"
                placeholder="Branch/Department"
                value={studentFormData.branch || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, branch: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Phone Number"
                value={studentFormData.phoneNumber || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="College Name"
                value={studentFormData.college || ''}
                onChange={(e) => setStudentFormData(prev => ({ ...prev, college: e.target.value }))}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mt-4">
              <div className="flex gap-3">               
                <button
                  onClick={async () => {
                    // Validate room selection
                    if (!selectedRoom) {
                      setActionError('Please select a room first');
                      return;
                    }
                    
                    // Validate all required fields
                    if (!studentFormData.name || !studentFormData.email || !studentFormData.studentId || 
                        !studentFormData.year || !studentFormData.branch || !studentFormData.phoneNumber || 
                        !studentFormData.college) {
                      setActionError('All fields are required: Name, Email, Student ID, Year, Branch, Phone Number, and College');
                      return;
                    }
                    
                    // Validate phone number format
                    if (!/^\d{10}$/.test(studentFormData.phoneNumber)) {
                      setActionError('Phone number must be exactly 10 digits');
                      return;
                    }
                    
                    try {
                      setActionLoading(true);
                      setActionError(null);
                      
                      // Step 1: Create the student
                      const newStudent = {
                        ...studentFormData,
                        role: 'student',
                        password: '12345678', // Default password
                        roomNumber: selectedRoom.roomNumber, // Include room number as required by backend
                        year: parseInt(studentFormData.year) || studentFormData.year // Ensure year is a number
                      };
                      
                      console.log('Creating and assigning student:', newStudent);
                      console.log('To room:', selectedRoom.roomNumber);
                      
                      const createResponse = await api.post('/api/users', newStudent);
                      const createdStudent = createResponse.data.data;
                      console.log('Student created successfully:', createdStudent);
                      console.log('Created student structure:', JSON.stringify(createdStudent, null, 2));
                      
                      // Step 2: Immediately assign the student to the selected room
                      // Check if studentId exists and log it
                      console.log('Student ID for assignment:', createdStudent.studentId);
                      console.log('Student _id for assignment:', createdStudent._id);
                      console.log('Room number for assignment:', selectedRoom.roomNumber);
                      
                      // Try assignment with studentId first, then with _id as fallback
                      let assignmentSuccess = false;
                      let assignResponse = null;
                      
                      // First attempt: Use studentId if available
                      if (createdStudent.studentId) {
                        const assignmentUrl = `/api/rooms/number/${selectedRoom.roomNumber}/assign/${createdStudent.studentId}`;
                        console.log('Attempting assignment with studentId via URL:', assignmentUrl);
                        
                        try {
                          assignResponse = await api.post(assignmentUrl);
                          console.log('Assignment successful with studentId:', assignResponse.data);
                          assignmentSuccess = true;
                        } catch (assignError) {
                          console.error('Assignment failed with studentId:', assignError.response?.data);
                          console.log('Will try with MongoDB _id as fallback...');
                        }
                      }
                      
                      // Second attempt: Use MongoDB _id as fallback
                      if (!assignmentSuccess && createdStudent._id) {
                        const assignmentUrl = `/api/rooms/number/${selectedRoom.roomNumber}/assign/${createdStudent._id}`;
                        console.log('Attempting assignment with _id via URL:', assignmentUrl);
                        
                        try {
                          assignResponse = await api.post(assignmentUrl);
                          console.log('Assignment successful with _id:', assignResponse.data);
                          assignmentSuccess = true;
                        } catch (assignError) {
                          console.error('Assignment failed with _id:', assignError.response?.data);
                        }
                      }
                      
                      // If both attempts failed, throw error
                      if (!assignmentSuccess) {
                        console.error('ERROR: Both assignment attempts failed!');
                        console.log('Available fields in created student:', Object.keys(createdStudent));
                        throw new Error('Failed to assign student to room - tried both studentId and _id');
                      }
                      
                      setActionSuccess(`Student ${createdStudent.name} created and assigned to room ${selectedRoom.roomNumber} successfully!`);
                      
                      // Reset form
                      setStudentFormData({
                        name: '',
                        email: '',
                        studentId: '',
                        year: '',
                        branch: '',
                        phoneNumber: '',
                        college: ''
                      });
                      
                      // Refresh all data
                      await fetchRooms();
                      await fetchAvailableStudents();
                      
                      // Update selected room data
                      const updatedRooms = await api.get('/api/rooms');
                      const updatedRoom = updatedRooms.data.data.find(r => r._id === selectedRoom._id);
                      if (updatedRoom) {
                        setSelectedRoom(updatedRoom);
                        console.log('Updated selected room after assignment:', updatedRoom);
                      }
                      
                    } catch (err) {
                      console.error('Error creating and assigning student:', err);
                      console.error('Error response:', err.response?.data);
                      const errorMessage = err.response?.data?.message || 'Failed to create and assign student. Please try again.';
                      setActionError(errorMessage);
                    } finally {
                      setActionLoading(false);
                    }
                  }}
                  disabled={actionLoading || !selectedRoom}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  {actionLoading ? 'Creating & Assigning...' : 'Create & Assign to Room'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageRooms;