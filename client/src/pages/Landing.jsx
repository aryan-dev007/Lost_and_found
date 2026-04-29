import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Landing = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const features = [
    {
      icon: '🔍',
      title: 'Smart Search',
      description: 'Find lost items using intelligent keyword matching and filters'
    },
    {
      icon: '📸',
      title: 'Image Upload',
      description: 'Upload clear photos to help identify and recover your belongings'
    },
    {
      icon: '🎯',
      title: 'Matching System',
      description: 'Automatic matching between lost and found items for quick recovery'
    },
    {
      icon: '🔐',
      title: 'Secure & Private',
      description: 'Your data is protected with industry-standard encryption'
    },
    {
      icon: '👥',
      title: 'Community Driven',
      description: 'Connect with your community to help each other recover items'
    },
    {
      icon: '⚡',
      title: 'Real-time Updates',
      description: 'Get instant notifications when items match your lost item'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Items Listed' },
    { number: '2.5K+', label: 'Items Recovered' },
    { number: '5K+', label: 'Active Users' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-blue-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-850">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 animate-blob animation-delay-4000"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl mx-auto mb-6 animate-bounce">
              <span className="text-4xl">🔍</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6 leading-tight animate-fade-in">
            Find What You've Lost
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in animation-delay-200">
            The intelligent platform connecting lost items with their owners. Report, search, and recover your belongings with our smart matching system.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in animation-delay-400">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition duration-200 shadow-xl hover:shadow-2xl text-lg"
            >
              🚀 Browse Items
            </button>
            {!token && (
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-4 glass rounded-xl border-2 border-white/30 text-gray-900 dark:text-white font-bold hover:bg-white/20 dark:hover:bg-white/10 transition duration-200 shadow-lg text-lg"
              >
                ✨ Get Started
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto animate-fade-in animation-delay-600">
            {stats.map((stat, idx) => (
              <div key={idx} className="glass rounded-2xl p-6 shadow-lg">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                <div className="text-gray-600 dark:text-gray-400 text-sm md:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text text-center mb-4">
            Why Choose Lost & Found?
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Experience the future of item recovery with our advanced features
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group glass rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300 transform hover:scale-105 hover:bg-white/40 dark:hover:bg-white/20"
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text text-center mb-4">
            How It Works
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 text-lg mb-16">
            Three simple steps to recover your lost items
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Report an Item',
                description: 'Upload photos and details of your lost or found item'
              },
              {
                step: '2',
                title: 'Smart Matching',
                description: 'Our system finds matching items from other users'
              },
              {
                step: '3',
                title: 'Get Connected',
                description: 'Connect with the right person and recover your item'
              }
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="glass rounded-2xl p-8 shadow-lg h-full">
                  <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 mt-4">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {idx < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
                    <div className="text-2xl text-blue-600 dark:text-blue-400 absolute -right-1 -top-1.5">→</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="glass rounded-3xl p-12 shadow-2xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
              Ready to Find Your Items?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Join thousands of users who have successfully recovered their belongings
            </p>
            {!token ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold rounded-xl transition duration-200 shadow-xl hover:shadow-2xl text-lg"
                >
                  Create Account
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 glass border-2 border-white/30 text-gray-900 dark:text-white font-bold hover:bg-white/20 dark:hover:bg-white/10 transition duration-200 shadow-lg text-lg rounded-xl"
                >
                  Sign In
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate('/report')}
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold rounded-xl transition duration-200 shadow-xl hover:shadow-2xl text-lg"
              >
                Report an Item Now
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4 text-center text-gray-600 dark:text-gray-400">
        <p>© 2026 Lost & Found Tracker. Helping you find what matters. 💙</p>
      </footer>
    </div>
  );
};

export default Landing;
