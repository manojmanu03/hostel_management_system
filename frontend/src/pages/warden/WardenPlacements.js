import React, { useState, useEffect } from 'react';

const WardenPlacements = () => {
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPlacements();
  }, []);

  const fetchPlacements = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/placements', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setPlacements(data.data || []);
      } else {
        setError('Failed to fetch placements');
      }
    } catch (err) {
      setError('Network error while fetching placements');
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
        <h1 className="text-2xl font-bold text-gray-900">Placement Management</h1>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Student Placements Overview
          </h3>
          
          {placements.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500 text-lg">No placements found</div>
              <p className="text-gray-400 mt-2">Student placement records will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {placements.map((placement) => (
                <div key={placement._id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">
                      {placement.student?.name || 'Unknown Student'}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      placement.status === 'placed' ? 'bg-green-100 text-green-800' :
                      placement.status === 'interviewing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {placement.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Company:</strong> {placement.company}</p>
                    <p><strong>Position:</strong> {placement.position}</p>
                    <p><strong>Package:</strong> ₹{placement.package} LPA</p>
                    <p><strong>Location:</strong> {placement.location}</p>
                    <p><strong>Date:</strong> {new Date(placement.placementDate).toLocaleDateString()}</p>
                    {placement.student?.studentId && (
                      <p><strong>Student ID:</strong> {placement.student.studentId}</p>
                    )}
                    {placement.student?.branch && (
                      <p><strong>Branch:</strong> {placement.student.branch}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Placement Statistics */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
            Placement Statistics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {placements.filter(p => p.status === 'placed').length}
              </div>
              <div className="text-sm text-green-800">Students Placed</div>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {placements.filter(p => p.status === 'interviewing').length}
              </div>
              <div className="text-sm text-yellow-800">In Process</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {placements.length > 0 ? 
                  Math.round(placements.reduce((sum, p) => sum + (p.package || 0), 0) / placements.length) 
                  : 0}
              </div>
              <div className="text-sm text-blue-800">Avg Package (LPA)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WardenPlacements;
