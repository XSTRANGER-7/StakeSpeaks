'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Volume2, VolumeX, Users } from 'lucide-react';

interface LiveAudioRoomProps {
  sessionId: string;
  isSpeaker: boolean;
}

export function LiveAudioRoom({ sessionId, isSpeaker }: LiveAudioRoomProps) {
  const [isMuted, setIsMuted] = useState(!isSpeaker);
  const [isDeafened, setIsDeafened] = useState(false);
  const [participants, setParticipants] = useState(1);
  const [agoraClient, setAgoraClient] = useState<any>(null);

  useEffect(() => {
    // Initialize Agora SDK
    const initializeAgora = async () => {
      try {
        // This would normally import the Agora SDK
        // For demo purposes, we'll simulate the connection
        console.log('Initializing Agora for session:', sessionId);
        
        // Generate Agora token via API
        const response = await fetch('/api/agora/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId }),
        });
        
        const { token } = await response.json();
        console.log('Got Agora token:', token);
        
        // In a real implementation, you would:
        // 1. Import AgoraRTC
        // 2. Create client
        // 3. Join channel with token
        // 4. Handle audio tracks
        
        setParticipants(Math.floor(Math.random() * 10) + 2);
      } catch (error) {
        console.error('Failed to initialize Agora:', error);
      }
    };

    initializeAgora();

    return () => {
      // Cleanup Agora client
      if (agoraClient) {
        agoraClient.leave();
      }
    };
  }, [sessionId]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
    // In real implementation: agoraClient.muteAudio(!isMuted)
  };

  const toggleDeafen = () => {
    setIsDeafened(!isDeafened);
    // In real implementation: agoraClient.muteAudio(!isDeafened)
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center text-gray-400">
          <Users className="h-4 w-4 mr-2" />
          {participants} participants connected
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-red-400 text-sm">LIVE</span>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-4">
        <div className="text-center text-gray-400 mb-4">
          {isSpeaker ? 'You are the speaker' : 'Listening to session...'}
        </div>
        
        <div className="flex justify-center space-x-4">
          <Button
            variant={isMuted ? "destructive" : "default"}
            size="lg"
            onClick={toggleMute}
            className={`${isSpeaker ? '' : 'opacity-50 cursor-not-allowed'}`}
            disabled={!isSpeaker}
          >
            {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
          
          <Button
            variant={isDeafened ? "destructive" : "default"}
            size="lg"
            onClick={toggleDeafen}
          >
            {isDeafened ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {!isSpeaker && (
        <div className="text-sm text-gray-400 text-center">
          Only the speaker can speak. You can listen and send Super Chats!
        </div>
      )}
    </div>
  );
}