import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Home, Save, X, Tv, Users, Clock, Calendar, Image, Link as LinkIcon } from 'lucide-react';
import { useChannels, Channel } from '../context/ChannelContext';

const AdminPanel: React.FC = () => {
  const { channels, addChannel, updateChannel, deleteChannel } = useChannels();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    streamUrl: '',
    image: '',
    homeTeamName: '',
    homeTeamLogo: '',
    awayTeamName: '',
    awayTeamLogo: '',
    matchTime: '',
    matchDate: '',
    isLive: false
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'taha7171') {
      setIsAuthenticated(true);
    } else {
      alert('Yanlış şifre!');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      streamUrl: '',
      image: '',
      homeTeamName: '',
      homeTeamLogo: '',
      awayTeamName: '',
      awayTeamLogo: '',
      matchTime: '',
      matchDate: '',
      isLive: false
    });
    setShowAddForm(false);
    setEditingChannel(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const channelData = {
      name: formData.name,
      streamUrl: formData.streamUrl,
      image: formData.image,
      homeTeam: {
        name: formData.homeTeamName,
        logo: formData.homeTeamLogo
      },
      awayTeam: {
        name: formData.awayTeamName,
        logo: formData.awayTeamLogo
      },
      matchTime: formData.matchTime,
      matchDate: formData.matchDate,
      isLive: formData.isLive
    };

    if (editingChannel) {
      updateChannel(editingChannel.id, channelData);
    } else {
      addChannel(channelData);
    }

    resetForm();
  };

  const handleEdit = (channel: Channel) => {
    setFormData({
      name: channel.name,
      streamUrl: channel.streamUrl,
      image: channel.image,
      homeTeamName: channel.homeTeam.name,
      homeTeamLogo: channel.homeTeam.logo,
      awayTeamName: channel.awayTeam.name,
      awayTeamLogo: channel.awayTeam.logo,
      matchTime: channel.matchTime,
      matchDate: channel.matchDate,
      isLive: channel.isLive
    });
    setEditingChannel(channel);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu kanalı silmek istediğinizden emin misiniz?')) {
      deleteChannel(id);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md border border-white/20">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Tv className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">Admin Paneli</h1>
            <p className="text-gray-300">Giriş yapmak için şifrenizi girin</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Şifre
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Şifrenizi girin"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 font-semibold"
            >
              Giriş Yap
            </button>
          </form>
          
          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <Home className="w-4 h-4" />
              <span>Ana Sayfaya Dön</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
                <h1 className="text-3xl font-bold text-white">RoadSports Admin</h1>
                <p className="text-gray-300 text-sm">Kanal Yönetim Paneli</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowAddForm(true)}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Kanal Ekle</span>
              </button>
              <Link
                to="/"
                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 backdrop-blur-sm"
              >
                <Home className="w-4 h-4" />
                <span>Ana Sayfa</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Add/Edit Form Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-white/20">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">
                  {editingChannel ? 'Kanal Düzenle' : 'Yeni Kanal Ekle'}
                </h2>
                <button
                  onClick={resetForm}
                  className="text-gray-400 hover:text-white transition-colors duration-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Tv className="w-4 h-4 inline mr-2" />
                      Kanal Adı
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="Kanal adını girin"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <LinkIcon className="w-4 h-4 inline mr-2" />
                      Yayın URL'si (M3U8)
                    </label>
                    <input
                      type="url"
                      value={formData.streamUrl}
                      onChange={(e) => setFormData({ ...formData, streamUrl: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="https://example.com/stream.m3u8"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Image className="w-4 h-4 inline mr-2" />
                      Kanal Resmi URL'si
                    </label>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="https://example.com/image.jpg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Users className="w-4 h-4 inline mr-2" />
                      Ev Sahibi Takım
                    </label>
                    <input
                      type="text"
                      value={formData.homeTeamName}
                      onChange={(e) => setFormData({ ...formData, homeTeamName: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="Takım adı"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Ev Sahibi Takım Logo URL'si
                    </label>
                    <input
                      type="url"
                      value={formData.homeTeamLogo}
                      onChange={(e) => setFormData({ ...formData, homeTeamLogo: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="https://example.com/logo.jpg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Users className="w-4 h-4 inline mr-2" />
                      Deplasman Takımı
                    </label>
                    <input
                      type="text"
                      value={formData.awayTeamName}
                      onChange={(e) => setFormData({ ...formData, awayTeamName: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="Takım adı"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Deplasman Takımı Logo URL'si
                    </label>
                    <input
                      type="url"
                      value={formData.awayTeamLogo}
                      onChange={(e) => setFormData({ ...formData, awayTeamLogo: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                      placeholder="https://example.com/logo.jpg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Maç Saati
                    </label>
                    <input
                      type="time"
                      value={formData.matchTime}
                      onChange={(e) => setFormData({ ...formData, matchTime: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Maç Tarihi
                    </label>
                    <input
                      type="date"
                      value={formData.matchDate}
                      onChange={(e) => setFormData({ ...formData, matchDate: e.target.value })}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                      required
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="flex items-center space-x-3 text-gray-300">
                      <input
                        type="checkbox"
                        checked={formData.isLive}
                        onChange={(e) => setFormData({ ...formData, isLive: e.target.checked })}
                        className="w-5 h-5 text-red-500 bg-white/10 border-white/20 rounded focus:ring-red-500"
                      />
                      <span>Canlı yayın</span>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-4 pt-6 border-t border-white/20">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-300"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingChannel ? 'Güncelle' : 'Kaydet'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Channels List */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Kanallar ({channels.length})</h2>
          
          {channels.length === 0 ? (
            <div className="text-center py-16">
              <Tv className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">Henüz kanal eklenmemiş</h3>
              <p className="text-gray-400 mb-6">İlk kanalınızı eklemek için yukarıdaki butona tıklayın</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {channels.map((channel) => (
                <div
                  key={channel.id}
                  className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 hover:bg-white/20 transition-all duration-300"
                >
                  <div className="relative h-32">
                    <img
                      src={channel.image}
                      alt={channel.name}
                      className="w-full h-full object-cover"
                    />
                    {channel.isLive && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                        <span>CANLI</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-2">{channel.name}</h3>
                    
                    <div className="flex items-center justify-between mb-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <img
                          src={channel.homeTeam.logo}
                          alt={channel.homeTeam.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                        <span className="text-gray-300">{channel.homeTeam.name}</span>
                      </div>
                      <span className="text-gray-400">vs</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-300">{channel.awayTeam.name}</span>
                        <img
                          src={channel.awayTeam.logo}
                          alt={channel.awayTeam.name}
                          className="w-6 h-6 rounded-full object-cover"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                      <span>{channel.matchTime}</span>
                      <span>{new Date(channel.matchDate).toLocaleDateString('tr-TR')}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <button
                        onClick={() => handleEdit(channel)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg transition-all duration-300 flex items-center space-x-1"
                      >
                        <Edit className="w-4 h-4" />
                        <span>Düzenle</span>
                      </button>
                      <button
                        onClick={() => handleDelete(channel.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition-all duration-300 flex items-center space-x-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Sil</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;