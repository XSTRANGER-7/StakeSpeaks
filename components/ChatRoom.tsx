'use client';

import { useEffect, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Send, DollarSign } from 'lucide-react';
import { useAccount } from 'wagmi';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: number;
  isSuperChat?: boolean;
  amount?: string;
}

interface ChatRoomProps {
  sessionId: string;
}

export function ChatRoom({ sessionId }: ChatRoomProps) {
  const { address } = useAccount();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const ablyClientRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Ably connection
    const initializeAbly = async () => {
      try {
        // Get Ably token from API
        const response = await fetch('/api/ably/token');
        const { token } = await response.json();
        
        // In a real implementation, you would:
        // 1. Import Ably
        // 2. Create client with token
        // 3. Subscribe to session channel
        // 4. Handle incoming messages
        
        console.log('Connected to chat for session:', sessionId);
        setIsConnected(true);
        
        // Simulate some messages
        const demoMessages: Message[] = [
          {
            id: '1',
            sender: '0x1234...5678',
            content: 'Welcome to the session!',
            timestamp: Date.now() - 60000,
          },
          {
            id: '2',
            sender: '0xabcd...efgh',
            content: 'Great topic, looking forward to this!',
            timestamp: Date.now() - 30000,
          },
          {
            id: '3',
            sender: '0x9876...5432',
            content: 'Thanks for the insights!',
            timestamp: Date.now() - 10000,
            isSuperChat: true,
            amount: '5.00',
          },
        ];
        
        setMessages(demoMessages);
      } catch (error) {
        console.error('Failed to initialize Ably:', error);
      }
    };

    initializeAbly();

    return () => {
      if (ablyClientRef.current) {
        ablyClientRef.current.close();
      }
    };
  }, [sessionId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim() || !address) return;

    const message: Message = {
      id: Date.now().toString(),
      sender: address,
      content: newMessage,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // In real implementation: publish to Ably channel
    console.log('Sending message:', message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-96 flex flex-col">
      {/* Connection Status */}
      <div className="px-4 py-2 border-b border-gray-800">
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm text-gray-400">
            {isConnected ? 'Connected' : 'Connecting...'}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div key={message.id} className="space-y-1">
            <div className="flex items-center space-x-2">
              <Avatar className="h-6 w-6 bg-purple-500">
                <AvatarFallback className="text-xs bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                  {message.sender.slice(2, 4).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm text-gray-400">
                {`${message.sender.slice(0, 6)}...${message.sender.slice(-4)}`}
              </span>
              <span className="text-xs text-gray-500">
                {new Date(message.timestamp).toLocaleTimeString()}
              </span>
              {message.isSuperChat && (
                <Badge className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs">
                  <DollarSign className="h-3 w-3 mr-1" />
                  ${message.amount}
                </Badge>
              )}
            </div>
            <div className={`ml-8 p-2 rounded-lg ${
              message.isSuperChat 
                ? 'bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-500/30' 
                : 'bg-gray-800'
            }`}>
              <p className="text-white text-sm">{message.content}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex space-x-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="bg-gray-800 border-gray-700 text-white"
            disabled={!isConnected}
          />
          <Button 
            onClick={sendMessage} 
            disabled={!newMessage.trim() || !isConnected}
            size="sm"
            className="bg-purple-500 hover:bg-purple-600"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}