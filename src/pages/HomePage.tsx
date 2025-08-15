import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, Calendar, Tv, Settings } from 'lucide-react';
import { useChannels } from '../context/ChannelContext';

const HomePage: React.FC = () => {
  const { channels } = useChannels();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                <Tv className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">RoadSports</h1>
                <p className="text-gray-300 text-sm">Canlı Futbol Yayınları</p>
              </div>
            </div>
            <Link 
              to="/admin" 
              className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm"
            >
              <Settings className="w-4 h-4" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Canlı Maçlar</h2>
          <p className="text-gray-300">En güncel futbol maçlarını canlı izleyin</p>
        </div>

        {/* Live Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((channel) => (
            <Link
              key={channel.id}
              to={`/channel/${channel.id}`}
              className="group relative bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/10"
            >
              {/* Channel Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={channel.image}
                  alt={channel.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Live Badge */}
                {channel.isLive && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 animate-pulse">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                    <span>CANLI</span>
                  </div>
                )}

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
              </div>

              {/* Channel Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3">{channel.name}</h3>
                
                {/* Teams */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={channel.homeTeam.logo}
                      alt={channel.homeTeam.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-white font-medium">{channel.homeTeam.name}</span>
                  </div>
                  <div className="text-gray-300 font-bold">VS</div>
                  <div className="flex items-center space-x-3">
                    <span className="text-white font-medium">{channel.awayTeam.name}</span>
                    <img
                      src={channel.awayTeam.logo}
                      alt={channel.awayTeam.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  </div>
                </div>

                {/* Match Info */}
                <div className="flex items-center justify-between text-sm text-gray-300">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{channel.matchTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(channel.matchDate)}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {channels.length === 0 && (
          <div className="text-center py-16">
            <Tv className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Henüz kanal eklenmemiş</h3>
            <p className="text-gray-400 mb-6">Admin panelinden yeni kanallar ekleyebilirsiniz</p>
            <Link
              to="/admin"
              className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300"
            >
              Admin Paneline Git
            </Link>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-md border-t border-white/10 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">RoadSports</span>
            </div>
            <p className="text-gray-400">© 2025 RoadSports. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;