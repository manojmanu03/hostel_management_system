import React, { useState, useEffect } from 'react';

const WardenRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/rooms', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setRooms(data.data || []);
      } else {
        setError('Failed to fetch rooms');
      }
    } catch (err) {
      setError('Network error while fetching rooms');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Room Management</h1>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Room Overview
          </h3>
          
          {rooms.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500 text-lg">No rooms found</div>
              <p className="text-gray-400 mt-2">Rooms will appear here once they are created by the admin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rooms.map((room) => (
                <div key={room._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">Room {room.roomNumber}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      room.isOccupied ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {room.isOccupied ? 'Occupied' : 'Available'}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Capacity: {room.capacity}</p>
                    <p>Block: {room.block}</p>
                    <p>Floor: {room.floor}</p>
                    {room.occupants && room.occupants.length > 0 && (
                      <div>
                        <p className="font-medium">Occupants:</p>
                        <ul className="ml-2">
                          {room.occupants.map((occupant, index) => (
                            <li key={index} className="text-xs">• {occupant.name}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WardenRooms;
