import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Team {
  name: string;
  logo: string;
}

export interface Channel {
  id: string;
  name: string;
  streamUrl: string;
  image: string;
  homeTeam: Team;
  awayTeam: Team;
  matchTime: string;
  matchDate: string;
  isLive: boolean;
}

interface ChannelContextType {
  channels: Channel[];
  addChannel: (channel: Omit<Channel, 'id'>) => void;
  updateChannel: (id: string, channel: Partial<Channel>) => void;
  deleteChannel: (id: string) => void;
  getChannel: (id: string) => Channel | undefined;
}

const ChannelContext = createContext<ChannelContextType | undefined>(undefined);

export const useChannels = () => {
  const context = useContext(ChannelContext);
  if (!context) {
    throw new Error('useChannels must be used within a ChannelProvider');
  }
  return context;
};

interface ChannelProviderProps {
  children: ReactNode;
}

export const ChannelProvider: React.FC<ChannelProviderProps> = ({ children }) => {
  const [channels, setChannels] = useState<Channel[]>([]);

  useEffect(() => {
    // Load channels from localStorage
    const savedChannels = localStorage.getItem('roadsports_channels');
    if (savedChannels) {
      setChannels(JSON.parse(savedChannels));
    } else {
      // Default channels
      const defaultChannels: Channel[] = [
        {
          id: '1',
          name: 'Süper Lig Kanalı',
          streamUrl: 'https://example.com/stream1.m3u8',
          image: 'https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=800',
          homeTeam: { name: 'Galatasaray', logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100' },
          awayTeam: { name: 'Fenerbahçe', logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100' },
          matchTime: '20:00',
          matchDate: '2025-01-27',
          isLive: true
        },
        {
          id: '2',
          name: 'Avrupa Ligi',
          streamUrl: 'https://example.com/stream2.m3u8',
          image: 'https://images.pexels.com/photos/1884574/pexels-photo-1884574.jpeg?auto=compress&cs=tinysrgb&w=800',
          homeTeam: { name: 'Barcelona', logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100' },
          awayTeam: { name: 'Real Madrid', logo: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=100' },
          matchTime: '22:00',
          matchDate: '2025-01-27',
          isLive: false
        }
      ];
      setChannels(defaultChannels);
      localStorage.setItem('roadsports_channels', JSON.stringify(defaultChannels));
    }
  }, []);

  const saveChannels = (newChannels: Channel[]) => {
    setChannels(newChannels);
    localStorage.setItem('roadsports_channels', JSON.stringify(newChannels));
  };

  const addChannel = (channel: Omit<Channel, 'id'>) => {
    const newChannel: Channel = {
      ...channel,
      id: Date.now().toString()
    };
    const newChannels = [...channels, newChannel];
    saveChannels(newChannels);
  };

  const updateChannel = (id: string, updatedChannel: Partial<Channel>) => {
    const newChannels = channels.map(channel =>
      channel.id === id ? { ...channel, ...updatedChannel } : channel
    );
    saveChannels(newChannels);
  };

  const deleteChannel = (id: string) => {
    const newChannels = channels.filter(channel => channel.id !== id);
    saveChannels(newChannels);
  };

  const getChannel = (id: string) => {
    return channels.find(channel => channel.id === id);
  };

  return (
    <ChannelContext.Provider value={{
      channels,
      addChannel,
      updateChannel,
      deleteChannel,
      getChannel
    }}>
      {children}
    </ChannelContext.Provider>
  );
};