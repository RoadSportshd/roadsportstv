import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Users, Tv, Play, Pause, Volume2, VolumeX, Maximize, Minimize } from 'lucide-react';
import { useChannels } from '../context/ChannelContext';

const ChannelPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getChannel } = useChannels();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState<NodeJS.Timeout | null>(null);

  const channel = id ? getChannel(id) : null;

  useEffect(() => {
    if (videoRef.current && channel) {
      const video = videoRef.current;
      video.src = channel.streamUrl;
      video.load();
    }
  }, [channel]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeout) {
      clearTimeout(controlsTimeout);
    }
    const timeout = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
    setControlsTimeout(timeout);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      videoRef.current?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  if (!channel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Tv className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Kanal bulunamadı</h2>
          <p className="text-gray-400 mb-6">Aradığınız kanal mevcut değil</p>
          <Link
            to="/"
            className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-lg hover:from-red-600 hover:to-orange-600 transition-all duration-300 inline-flex items-center space-x-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-md border-b border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center space-x-3 text-white hover:text-gray-300 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Ana Sayfa</span>
            </Link>
            
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold">RoadSports</span>
            </div>
          </div>
        </div>
      </header>

      {/* Video Player */}
      <div className="relative">
        <div 
          className="relative bg-black aspect-video max-h-[70vh]"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => isPlaying && setShowControls(false)}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-contain"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onLoadedData={() => {
              if (videoRef.current) {
                videoRef.current.play().catch(() => {
                  // Auto-play might be blocked
                });
              }
            }}
          />

          {/* Video Controls Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
            {/* Play/Pause Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={togglePlay}
                className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300"
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white ml-1" />
                )}
              </button>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={togglePlay}
                    className="text-white hover:text-gray-300 transition-colors duration-300"
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  
                  <button
                    onClick={toggleMute}
                    className="text-white hover:text-gray-300 transition-colors duration-300"
                  >
                    {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                  </button>
                </div>

                <div className="flex items-center space-x-4">
                  {channel.isLive && (
                    <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span>CANLI</span>
                    </div>
                  )}
                  
                  <button
                    onClick={toggleFullscreen}
                    className="text-white hover:text-gray-300 transition-colors duration-300"
                  >
                    {isFullscreen ? <Minimize className="w-6 h-6" /> : <Maximize className="w-6 h-6" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Match Information */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">{channel.name}</h1>
            {channel.isLive && (
              <div className="inline-flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span>CANLI YAYIN</span>
              </div>
            )}
          </div>

          {/* Teams */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-8">
              {/* Home Team */}
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white/20">
                  <img
                    src={channel.homeTeam.logo}
                    alt={channel.homeTeam.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{channel.homeTeam.name}</h3>
                <p className="text-gray-300 text-sm">Ev Sahibi</p>
              </div>

              {/* VS */}
              <div className="text-center px-8">
                <div className="text-4xl font-bold text-white mb-2">VS</div>
                <div className="w-16 h-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full"></div>
              </div>

              {/* Away Team */}
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-4 border-white/20">
                  <img
                    src={channel.awayTeam.logo}
                    alt={channel.awayTeam.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{channel.awayTeam.name}</h3>
                <p className="text-gray-300 text-sm">Deplasman</p>
              </div>
            </div>
          </div>

          {/* Match Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-xl p-6 text-center">
              <Clock className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <h4 className="text-lg font-semibold text-white mb-1">Maç Saati</h4>
              <p className="text-2xl font-bold text-gray-300">{channel.matchTime}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-6 text-center">
              <Calendar className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <h4 className="text-lg font-semibold text-white mb-1">Tarih</h4>
              <p className="text-lg font-bold text-gray-300">{formatDate(channel.matchDate)}</p>
            </div>

            <div className="bg-white/5 rounded-xl p-6 text-center">
              <Users className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <h4 className="text-lg font-semibold text-white mb-1">Durum</h4>
              <p className="text-lg font-bold text-gray-300">
                {channel.isLive ? 'Canlı Yayın' : 'Yakında'}
              </p>
            </div>
          </div>

          {/* Stream Info */}
          <div className="mt-8 p-6 bg-white/5 rounded-xl">
            <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
              <Tv className="w-5 h-5 mr-2" />
              Yayın Bilgileri
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-400">Kanal:</span>
                <span className="text-white ml-2 font-medium">{channel.name}</span>
              </div>
              <div>
                <span className="text-gray-400">Kalite:</span>
                <span className="text-white ml-2 font-medium">HD</span>
              </div>
              <div>
                <span className="text-gray-400">Format:</span>
                <span className="text-white ml-2 font-medium">HLS (M3U8)</span>
              </div>
              <div>
                <span className="text-gray-400">Durum:</span>
                <span className={`ml-2 font-medium ${channel.isLive ? 'text-green-400' : 'text-yellow-400'}`}>
                  {channel.isLive ? 'Aktif' : 'Beklemede'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChannelPage;