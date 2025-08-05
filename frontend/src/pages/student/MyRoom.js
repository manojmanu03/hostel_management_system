import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../utils/api';

const MyRoom = () => {
  const { user } = useAuth();
  const [room, setRoom] = useState(null);
  const [roommates, setRoommates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRoomData = async () => {
      try {
        if (!user.roomNumber) {
          setLoading(false);
          return;
        }

        // Fetch room details
        const roomResponse = await api.get('/api/rooms/my-room');
        setRoom(roomResponse.data.data);

        // Fetch roommates
        const roommatesResponse = await api.get('/api/rooms/my-roommates');
        setRoommates(roommatesResponse.data.data);
      } catch (err) {
        console.error('Error fetching room data:', err);
        setError('Failed to load room data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchRoomData();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  if (!user.roomNumber) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <div className="mb-4">
          <i className="fas fa-home text-5xl text-gray-300"></i>
        </div>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">No Room Assigned</h2>
        <p className="text-gray-500 mb-4">
          You don't have a room assigned yet. Please contact the hostel administration for room allocation.
        </p>
        <div className="mt-6 p-4 bg-blue-50 rounded-md">
          <p className="text-sm text-blue-700">
            <i className="fas fa-info-circle mr-2"></i>
            Room allocation is typically done at the beginning of each academic year or semester.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Room Details Card */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 bg-primary-600 text-white">
          <h3 className="text-lg leading-6 font-medium">Room Details</h3>
          <p className="mt-1 max-w-2xl text-sm">Information about your assigned room</p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl className="sm:divide-y sm:divide-gray-200">
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Room Number</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{room?.roomNumber}</dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Room Type</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {room?.specialPurpose ? 'Special Purpose' : 'Standard'}
                {room?.purpose && ` - ${room.purpose}`}
              </dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Capacity</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{room?.capacity}</dd>
            </div>
            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt className="text-sm font-medium text-gray-500">Current Occupancy</dt>
              <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                {room?.currentOccupancy} / {room?.capacity}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Roommates Card */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 bg-primary-600 text-white">
          <h3 className="text-lg leading-6 font-medium">Roommates</h3>
          <p className="mt-1 max-w-2xl text-sm">Other students sharing your room</p>
        </div>
        <div className="border-t border-gray-200">
          {roommates.length > 0 ? (
            <div className="grid gap-6 p-6">
              {roommates.map((roommate) => (
                <div key={roommate._id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary-500 flex items-center justify-center text-white text-lg font-semibold">
                      {roommate.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-lg font-semibold text-gray-900">{roommate.name}</h4>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                          Roommate
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center text-sm">
                            <i className="fas fa-envelope text-gray-400 w-4 mr-2"></i>
                            <span className="text-gray-600">Email:</span>
                            <span className="ml-2 text-gray-900">{roommate.email}</span>
                          </div>
                          
                          {roommate.studentId && (
                            <div className="flex items-center text-sm">
                              <i className="fas fa-id-card text-gray-400 w-4 mr-2"></i>
                              <span className="text-gray-600">Student ID:</span>
                              <span className="ml-2 text-gray-900">{roommate.studentId}</span>
                            </div>
                          )}
                          
                          {roommate.phoneNumber && (
                            <div className="flex items-center text-sm">
                              <i className="fas fa-phone text-gray-400 w-4 mr-2"></i>
                              <span className="text-gray-600">Phone:</span>
                              <span className="ml-2 text-gray-900">{roommate.phoneNumber}</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="space-y-2">
                          {roommate.branch && (
                            <div className="flex items-center text-sm">
                              <i className="fas fa-graduation-cap text-gray-400 w-4 mr-2"></i>
                              <span className="text-gray-600">Branch:</span>
                              <span className="ml-2 text-gray-900">{roommate.branch}</span>
                            </div>
                          )}
                          
                          {roommate.year && (
                            <div className="flex items-center text-sm">
                              <i className="fas fa-calendar text-gray-400 w-4 mr-2"></i>
                              <span className="text-gray-600">Year:</span>
                              <span className="ml-2 text-gray-900">
                                {roommate.year}{roommate.year === 1 ? 'st' : roommate.year === 2 ? 'nd' : roommate.year === 3 ? 'rd' : 'th'} Year
                              </span>
                            </div>
                          )}
                          
                          {roommate.college && (
                            <div className="flex items-center text-sm">
                              <i className="fas fa-university text-gray-400 w-4 mr-2"></i>
                              <span className="text-gray-600">College:</span>
                              <span className="ml-2 text-gray-900">{roommate.college}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-4 py-5 sm:px-6 text-center text-gray-500">
              You don't have any roommates at the moment.
            </div>
          )}
        </div>
      </div>

      {/* Room Guidelines */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-4 py-5 sm:px-6 bg-primary-600 text-white">
          <h3 className="text-lg leading-6 font-medium">Room Guidelines</h3>
          <p className="mt-1 max-w-2xl text-sm">Important rules to follow</p>
        </div>
        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700">
            <li>Keep your room clean and tidy at all times.</li>
            <li>Respect your roommates' privacy and personal belongings.</li>
            <li>Maintain silence during study hours (8:00 PM - 10:00 PM).</li>
            <li>No cooking or use of heating appliances in the room.</li>
            <li>Report any maintenance issues promptly to the hostel administration.</li>
            <li>Conserve electricity and water. Switch off lights and fans when not in use.</li>
            <li>No visitors are allowed in the rooms without prior permission.</li>
            <li>Adhere to the hostel entry and exit timings.</li>
            <li>Any damage to room furniture or fixtures will be charged to the occupants.</li>
            <li>Maintain a cordial and respectful relationship with your roommates.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MyRoom;