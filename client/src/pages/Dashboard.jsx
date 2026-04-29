import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../utils/api';

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItems();
  }, [search, category, status, token]);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      if (status) params.status = status;
      const res = await API.get('/items', { params });
      setItems(res.data);
    } catch (err) {
      setItems([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line
  }, [search, category, status]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Lost & Found Items</h1>
          <p className="text-gray-600 dark:text-gray-400">Search and connect with your belongings</p>
        </div>

        {/* Search & Filter Section */}
        <div className="glass rounded-2xl p-6 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by title or location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 dark:bg-gray-800 dark:text-white transition"
            />
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 dark:bg-gray-800 dark:text-white transition"
            >
              <option value="">All Categories</option>
              <option value="ID Cards">ID Cards</option>
              <option value="Electronics">Electronics</option>
              <option value="Wallets">Wallets</option>
              <option value="Books">Books</option>
              <option value="Others">Others</option>
            </select>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 dark:bg-gray-800 dark:text-white transition"
            >
              <option value="">All Status</option>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
              <option value="Claimed">Claimed</option>
            </select>
            {token && (
              <button
                onClick={() => navigate('/report')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl transition duration-200 shadow-lg hover:shadow-xl"
              >
                Report Item
              </button>
            )}
          </div>
        </div>

        {/* Items Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="loader"></div>
          </div>
        ) : items.length === 0 ? (
          <div className="glass rounded-2xl p-12 text-center shadow-xl">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No items found</h3>
            <p className="text-gray-600 dark:text-gray-400">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {items.map(item => (
              <div
                key={item._id}
                onClick={() => navigate(`/items/${item._id}`)}
                className="group glass rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 cursor-pointer transform hover:scale-105"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800">
                  <img
                    src={item.image ? `http://localhost:5000/uploads/${item.image}` : '/placeholder.png'}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`inline-block px-4 py-2 text-xs font-bold rounded-full shadow-lg backdrop-blur-sm ${
                      item.status === 'Lost'
                        ? 'bg-red-500/90 text-white'
                        : item.status === 'Found'
                        ? 'bg-green-500/90 text-white'
                        : 'bg-gray-500/90 text-white'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">📍 {item.location}</span>
                    <span className="flex items-center gap-1">📅 {new Date(item.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
