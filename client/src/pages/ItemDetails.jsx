import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../utils/api';

const ItemDetails = () => {
  const { id } = useParams();
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [item, setItem] = useState(null);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notification, setNotification] = useState('');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchItem();
  }, [id, token, navigate]);

  const fetchItem = async () => {
    try {
      const res = await API.get(`/items/${id}`);
      setItem(res.data);
      fetchMatches();
    } catch (err) {
      setError('Failed to load item details');
    } finally {
      setLoading(false);
    }
  };

  const fetchMatches = async () => {
    try {
      const res = await API.get(`/match/${id}`);
      if (res.data && res.data.length > 0) {
        setMatches(res.data);
        setNotification(`Found ${res.data.length} possible match(es)!`);
      }
    } catch (err) {
      console.log('No matches found');
    }
  };

  const handleMarkClaimed = async () => {
    try {
      await API.patch(`/items/${id}/claim`);
      setItem((prev) => ({ ...prev, status: 'Claimed' }));
      setNotification('Item marked as claimed!');
    } catch (err) {
      setError('Failed to mark item as claimed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await API.delete(`/items/${id}`);
      navigate('/');
    } catch (err) {
      setError('Failed to delete item');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850">
        <div className="text-center">
          <div className="loader mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading item details...</p>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850 px-4">
        <div className="glass rounded-2xl p-8 text-center shadow-xl max-w-md w-full">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-red-600 dark:text-red-400 mb-6 font-semibold">{error || 'Item not found'}</p>
          <button
            onClick={() => navigate('/')}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition duration-200 shadow-lg hover:shadow-xl"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {notification && (
          <div className="mb-6 p-4 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl border border-green-300 dark:border-green-700 fade-in font-semibold">
            ✅ {notification}
          </div>
        )}

        {/* Main Item Card */}
        <div className="glass rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Item Image */}
            <div className="flex items-center justify-center">
              <div className="w-full rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={item.image ? `http://localhost:5000/uploads/${item.image}` : 'https://via.placeholder.com/400'}
                  alt={item.title}
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>

            {/* Item Details */}
            <div>
              <h1 className="text-4xl font-bold gradient-text mb-4">{item.title}</h1>

              {/* Status Badge */}
              <div className="mb-6">
                <span
                  className={`inline-block px-6 py-3 rounded-full text-white font-bold shadow-lg ${
                    item.status === 'Lost'
                      ? 'bg-gradient-to-r from-red-500 to-red-600'
                      : item.status === 'Found'
                      ? 'bg-gradient-to-r from-green-500 to-green-600'
                      : 'bg-gradient-to-r from-gray-500 to-gray-600'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              {/* Details Grid */}
              <div className="space-y-4 mb-8">
                <div className="p-4 bg-white/20 dark:bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-1">Category</p>
                  <p className="text-gray-900 dark:text-white text-lg font-medium">{item.category}</p>
                </div>
                <div className="p-4 bg-white/20 dark:bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-1">📍 Location</p>
                  <p className="text-gray-900 dark:text-white text-lg font-medium">{item.location}</p>
                </div>
                <div className="p-4 bg-white/20 dark:bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-1">📅 Date</p>
                  <p className="text-gray-900 dark:text-white text-lg font-medium">{new Date(item.date).toLocaleDateString()}</p>
                </div>
                <div className="p-4 bg-white/20 dark:bg-white/10 rounded-xl backdrop-blur-sm">
                  <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-1">Posted by</p>
                  <p className="text-gray-900 dark:text-white text-lg font-medium">@{item.userId?.username}</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8 p-4 bg-white/20 dark:bg-white/10 rounded-xl backdrop-blur-sm">
                <p className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">Description</p>
                <p className="text-gray-900 dark:text-white leading-relaxed">{item.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {user && (user.id === item.userId?._id || user.isAdmin) && item.status !== 'Claimed' && (
                  <>
                    <button
                      onClick={handleMarkClaimed}
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-xl transition duration-200 shadow-lg hover:shadow-xl"
                    >
                      ✓ Mark as Claimed
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold rounded-xl transition duration-200 shadow-lg hover:shadow-xl"
                    >
                      🗑️ Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Matches Section */}
        {matches.length > 0 && (
          <div className="glass rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold gradient-text mb-6">🎯 Possible Matches</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {matches.map((match) => (
                <div
                  key={match._id}
                  onClick={() => navigate(`/items/${match._id}`)}
                  className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer transform hover:scale-105 bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <div className="relative h-40 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800">
                    <img
                      src={match.image ? `http://localhost:5000/uploads/${match.image}` : 'https://via.placeholder.com/200'}
                      alt={match.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">{match.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{match.description}</p>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white ${
                        match.status === 'Lost' ? 'bg-red-500/80' : match.status === 'Found' ? 'bg-green-500/80' : 'bg-gray-500/80'
                      }`}
                    >
                      {match.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetails;
