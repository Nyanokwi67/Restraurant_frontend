import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/slices/authSlice';

const Dashboard = () => {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800">
                Restaurant Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">
                Welcome, {user?.first_name}!
              </span>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              User Information
            </h2>
            <div className="space-y-3">
              <p className="text-gray-600">
                <span className="font-semibold">Name:</span> {user?.first_name} {user?.last_name}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Email:</span> {user?.email}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">Role:</span> {user?.role.name}
              </p>
              <p className="text-gray-600">
                <span className="font-semibold">User ID:</span> {user?.id}
              </p>
            </div>
          </div>

          <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              🎉 Authentication Success!
            </h2>
            <p className="text-gray-600">
              You have successfully logged in. Your JWT token is stored securely and will be automatically included in all API requests.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;