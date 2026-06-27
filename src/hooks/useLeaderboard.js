import { useEffect, useState } from 'react';
import io from 'socket.io-client';

export function useLeaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000');

    socket.on('connect', () => {
      setConnected(true);
      socket.emit('subscribe:leaderboard');
    });

    socket.on('leaderboard:update', (data) => {
      setLeaderboard(data);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    return () => socket.close();
  }, []);

  return { leaderboard, connected };
}
