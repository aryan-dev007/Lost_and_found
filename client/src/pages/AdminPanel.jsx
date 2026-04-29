import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../utils/api';

const AdminPanel = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [users, setUsers] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('users');
  const [notification, setNotification] = useState('');

  useEffect(() => {
    if (!user?.isAdmin) {
      navigate('/');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      const [usersRes, itemsRes] = await Promise.all([
        API.get('/users/users'),
        API.get('/users/items'),
      ]);
      setUsers(usersRes.data);
      setItems(itemsRes.data);
    } catch (err) {
      setError('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await API.delete(`/users/${userId}`);
      setUsers(users.filter((u) => u._id !== userId));
      setNotification('User deleted successfully');
    } catch (err) {
      setError('Failed to delete user');
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await API.delete(`/items/${itemId}`);
      setItems(items.filter((i) => i._id !== itemId));
      setNotification('Item deleted successfully');
    } catch (err) {
      setError('Failed to delete item');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850">
        <div className="text-center">
          <div className="loader mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading admin data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">⚙️ Admin Panel</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage users and items on the platform</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-xl border border-red-300 dark:border-red-700 fade-in font-semibold">
            {error}
          </div>
        )}

        {notification && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl border border-green-300 dark:border-green-700 fade-in font-semibold">
            ✅ {notification}
          </div>
        )}

        {/* Tabs */}
        <div className="glass rounded-2xl p-1 shadow-xl mb-6 inline-flex gap-2">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 font-semibold rounded-xl transition ${
              activeTab === 'users'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            👥 Users ({users.length})
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className={`px-6 py-3 font-semibold rounded-xl transition ${
              activeTab === 'items'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            📦 Items ({items.length})
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="glass rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/20 dark:bg-white/10 border-b border-white/20">
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Username</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Email</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Role</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id} className="border-b border-white/10 hover:bg-white/30 dark:hover:bg-white/5 transition">
                      <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{u.username}</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{u.email}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold text-white ${u.isAdmin ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-gray-500 to-gray-600'}`}>
                          {u.isAdmin ? '👑 Admin' : 'User'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteUser(u._id)}
                          className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold rounded-lg transition duration-200 shadow-md hover:shadow-lg text-sm"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Items Tab */}
        {activeTab === 'items' && (
          <div className="glass rounded-2xl shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-white/20 dark:bg-white/10 border-b border-white/20">
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Title</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Category</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Status</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Posted By</th>
                    <th className="px-6 py-4 text-left text-gray-900 dark:text-white font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="border-b border-white/10 hover:bg-white/30 dark:hover:bg-white/5 transition">
                      <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{item.title}</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{item.category}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-4 py-2 rounded-full text-sm font-bold text-white ${
                            item.status === 'Lost' ? 'bg-gradient-to-r from-red-500 to-pink-600' : item.status === 'Found' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gradient-to-r from-gray-500 to-gray-600'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">@{item.userId?.username}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleDeleteItem(item._id)}
                          className="px-4 py-2 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-semibold rounded-lg transition duration-200 shadow-md hover:shadow-lg text-sm"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
