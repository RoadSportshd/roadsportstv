import React, { useState } from 'react';
import { Database, Server, User, Key, CheckCircle, Tv } from 'lucide-react';

interface SetupProps {
  onSetupComplete: () => void;
}

const Setup: React.FC<SetupProps> = ({ onSetupComplete }) => {
  const [formData, setFormData] = useState({
    dbHost: 'localhost',
    dbName: 'roadsports',
    dbUser: 'root',
    dbPassword: '',
    adminPassword: 'taha7171'
  });
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate setup process
    setTimeout(() => {
      // Save setup data to localStorage (in a real app, this would be sent to backend)
      localStorage.setItem('roadsports_db_config', JSON.stringify(formData));
      localStorage.setItem('roadsports_setup_complete', 'true');
      
      setStep(3);
      setIsLoading(false);
      
      setTimeout(() => {
        onSetupComplete();
      }, 2000);
    }, 3000);
  };

  const downloadSQLFile = () => {
    const sqlContent = `-- RoadSports Database Schema
-- Created: ${new Date().toISOString()}

CREATE DATABASE IF NOT EXISTS roadsports;
USE roadsports;

-- Channels table
CREATE TABLE IF NOT EXISTS channels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    stream_url TEXT NOT NULL,
    image_url TEXT,
    home_team_name VARCHAR(255) NOT NULL,
    home_team_logo TEXT,
    away_team_name VARCHAR(255) NOT NULL,
    away_team_logo TEXT,
    match_time TIME NOT NULL,
    match_date DATE NOT NULL,
    is_live BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admin settings table
CREATE TABLE IF NOT EXISTS admin_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(255) UNIQUE NOT NULL,
    setting_value TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default admin password
INSERT INTO admin_settings (setting_key, setting_value) 
VALUES ('admin_password', 'taha7171') 
ON DUPLICATE KEY UPDATE setting_value = 'taha7171';

-- Sample data
INSERT INTO channels (name, stream_url, image_url, home_team_name, home_team_logo, away_team_name, away_team_logo, match_time, match_date, is_live) VALUES
('Süper Lig Kanalı', 'https://example.com/stream1.m3u8', 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800', 'Galatasaray', 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100', 'Fenerbahçe', 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100', '20:00:00', CURDATE(), TRUE),
('Avrupa Ligi', 'https://example.com/stream2.m3u8', 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=800', 'Barcelona', 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100', 'Real Madrid', 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100', '22:00:00', CURDATE(), FALSE);
`;

    const blob = new Blob([sqlContent], { type: 'text/sql' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roadsports_database.sql';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-md text-center border border-white/20">
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-4">Kurulum Tamamlandı!</h1>
          <p className="text-gray-300 mb-6">RoadSports başarıyla kuruldu. Uygulamaya yönlendiriliyorsunuz...</p>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 w-full max-w-2xl border border-white/20">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Tv className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">RoadSports Kurulumu</h1>
          <p className="text-gray-300">Uygulamanızı kullanmaya başlamak için kurulum adımlarını tamamlayın</p>
        </div>

        {/* Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 1 ? 'bg-red-500 text-white' : 'bg-white/20 text-gray-400'}`}>
              1
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-red-500' : 'bg-white/20'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 2 ? 'bg-red-500 text-white' : 'bg-white/20 text-gray-400'}`}>
              2
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-red-500' : 'bg-white/20'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 3 ? 'bg-green-500 text-white' : 'bg-white/20 text-gray-400'}`}>
              3
            </div>
          </div>
        </div>

        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">Adım 1: Veritabanı Dosyasını İndirin</h2>
            <div className="bg-white/5 rounded-xl p-6 mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <Database className="w-6 h-6 text-red-500" />
                <h3 className="text-lg font-semibold text-white">SQL Dosyası</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Öncelikle veritabanı şemasını içeren SQL dosyasını indirin ve MySQL sunucunuzda çalıştırın.
              </p>
              <button
                onClick={downloadSQLFile}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 flex items-center space-x-2"
              >
                <Database className="w-4 h-4" />
                <span>SQL Dosyasını İndir</span>
              </button>
            </div>
            <div className="text-center">
              <button
                onClick={() => setStep(2)}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300"
              >
                Devam Et
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-6">Adım 2: Veritabanı Bağlantısı</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Server className="w-4 h-4 inline mr-2" />
                    Sunucu Adresi
                  </label>
                  <input
                    type="text"
                    value={formData.dbHost}
                    onChange={(e) => setFormData({ ...formData, dbHost: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="localhost"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Database className="w-4 h-4 inline mr-2" />
                    Veritabanı Adı
                  </label>
                  <input
                    type="text"
                    value={formData.dbName}
                    onChange={(e) => setFormData({ ...formData, dbName: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="roadsports"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Kullanıcı Adı
                  </label>
                  <input
                    type="text"
                    value={formData.dbUser}
                    onChange={(e) => setFormData({ ...formData, dbUser: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="root"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Key className="w-4 h-4 inline mr-2" />
                    Şifre
                  </label>
                  <input
                    type="password"
                    value={formData.dbPassword}
                    onChange={(e) => setFormData({ ...formData, dbPassword: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Veritabanı şifresi"
                  />
                </div>
              </div>

              <div className="bg-white/5 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">Admin Paneli Şifresi</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Admin paneline erişim için kullanılacak şifre (varsayılan: taha7171)
                </p>
                <input
                  type="password"
                  value={formData.adminPassword}
                  onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                  placeholder="Admin şifresi"
                  required
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all duration-300"
                >
                  Geri
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Kuruluyor...</span>
                    </>
                  ) : (
                    <span>Kurulumu Tamamla</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Setup;