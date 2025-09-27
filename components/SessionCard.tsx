'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Clock, DollarSign, Mic } from 'lucide-react';
import Link from 'next/link';
import { formatEther } from 'viem';

interface Session {
  id: number;
  speaker: string;
  title: string;
  description: string;
  startTime: bigint;
  endTime: bigint;
  stakeAmount: bigint;
  totalStaked: bigint;
  totalSuperChats: bigint;
  isActive: boolean;
  isEnded: boolean;
  attendeeCount: bigint;
}

interface SessionCardProps {
  session: Session;
}

export function SessionCard({ session }: SessionCardProps) {
  const startDate = new Date(Number(session.startTime) * 1000);
  const endDate = new Date(Number(session.endTime) * 1000);
  const totalRevenue = Number(formatEther(session.totalStaked + session.totalSuperChats));

  const getStatusBadge = () => {
    if (session.isActive) {
      return <Badge className="bg-red-500 text-white">🔴 Live</Badge>;
    }
    if (session.isEnded) {
      return <Badge variant="secondary" className="bg-gray-600">Ended</Badge>;
    }
    return <Badge className="bg-blue-500 text-white">Upcoming</Badge>;
  };

  return (
    <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="h-10 w-10 bg-purple-500">
              <AvatarFallback className="bg-gradient-to-r from-purple-500 to-blue-500 text-white">
                {session.speaker.slice(2, 4).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-400">
                {`${session.speaker.slice(0, 6)}...${session.speaker.slice(-4)}`}
              </p>
            </div>
          </div>
          {getStatusBadge()}
        </div>
        
        <div>
          <h3 className="font-semibold text-white mb-1 line-clamp-2">
            {session.title}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2">
            {session.description}
          </p>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-gray-400">
            <Clock className="h-4 w-4 mr-1" />
            {startDate.toLocaleDateString()} at {startDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="text-center">
            <div className="flex items-center justify-center text-gray-400 mb-1">
              <DollarSign className="h-4 w-4" />
            </div>
            <div className="text-white font-medium">
              ${Number(formatEther(session.stakeAmount)).toFixed(0)}
            </div>
            <div className="text-gray-500">Stake</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center text-gray-400 mb-1">
              <Users className="h-4 w-4" />
            </div>
            <div className="text-white font-medium">
              {Number(session.attendeeCount)}
            </div>
            <div className="text-gray-500">Attendees</div>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center text-gray-400 mb-1">
              <Mic className="h-4 w-4" />
            </div>
            <div className="text-white font-medium">
              ${totalRevenue.toFixed(0)}
            </div>
            <div className="text-gray-500">Revenue</div>
          </div>
        </div>

        <div className="pt-2">
          {session.isActive ? (
            <Link href={`/session/${session.id}`}>
              <Button className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600">
                🔴 Join Live Session
              </Button>
            </Link>
          ) : session.isEnded ? (
            <Link href={`/session/${session.id}`}>
              <Button variant="outline" className="w-full border-gray-600 text-gray-400">
                View Summary
              </Button>
            </Link>
          ) : (
            <Link href={`/session/${session.id}`}>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600">
                View Details & Stake
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}