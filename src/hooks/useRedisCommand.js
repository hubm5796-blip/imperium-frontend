import { useState } from 'react';

export function useRedisCommand() {
  const [isProcessing, setIsProcessing] = useState(false);

  const sendCommand = async (payload) => {
    setIsProcessing(true);
    try {
      const response = await fetch('https://api.imperiummc.net/api/redis/command', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send command to Redis');
      }

      console.log(`[RedisCommand] Dispatched ${payload.action} successfully. ID: ${data.id}`);
      return { success: true, id: data.id };
    } catch (err) {
      console.error('[RedisCommand] Error:', err.message);
      // Fallback alert for the user in case API fails
      alert(`Error dispatching REDIS Command:\n${err.message}`);
      return { success: false, error: err.message };
    } finally {
      setIsProcessing(false);
    }
  };

  return { sendCommand, isProcessing };
}
