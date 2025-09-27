'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Users, Clock, DollarSign, Mic, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { CreateSessionModal } from '@/components/CreateSessionModal';
import { MoonPayWidget } from '@/components/MoonPayWidget';
import { SessionCard } from '@/components/SessionCard';
import { StatsCard } from '@/components/StatsCard';
import { formatEther, parseEther } from 'viem';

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

export default function DashboardPage() {
  const { address, isConnected } = useAccount();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [userStats, setUserStats] = useState({
    totalEarned: '0',
    sessionsAttended: 0,
    sessionsHosted: 0,
    usdcBalance: '0',
  });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isMoonPayOpen, setIsMoonPayOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isConnected && address) {
      fetchSessions();
      fetchUserStats();
    }
  }, [isConnected, address]);

  const fetchSessions = async () => {
    try {
      const response = await fetch('/api/sessions');
      const data = await response.json();
      setSessions(data.sessions || []);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStats = async () => {
    if (!address) return;
    
    try {
      const response = await fetch(`/api/user/stats?address=${address}`);
      const data = await response.json();
      setUserStats(data);
    } catch (error) {
      console.error('Failed to fetch user stats:', error);
    }
  };

  const upcomingSessions = sessions.filter(s => 
    !s.isActive && !s.isEnded && s.startTime > BigInt(Math.floor(Date.now() / 1000))
  );
  
  const liveSessions = sessions.filter(s => s.isActive && !s.isEnded);
  
  const pastSessions = sessions.filter(s => s.isEnded);

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950 flex items-center justify-center">
        <Card className="bg-gray-900/50 border-gray-800 p-8 text-center">
          <CardContent className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Connect Your Wallet</h2>
            <p className="text-gray-400">Please connect your wallet to access the dashboard</p>
            <ConnectButton />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              SpeakStake Dashboard
            </h1>
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setIsMoonPayOpen(true)}
                variant="outline"
                className="border-green-500 text-green-400 hover:bg-green-500 hover:text-white"
              >
                <DollarSign className="h-4 w-4 mr-2" />
                Buy USDC
              </Button>
              <Button
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Session
              </Button>
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="USDC Balance"
            value={`$${userStats.usdcBalance}`}
            icon={<DollarSign className="h-6 w-6" />}
            trend="+12.5%"
            trendUp={true}
          />
          <StatsCard
            title="Total Earned"
            value={`$${userStats.totalEarned}`}
            icon={<TrendingUp className="h-6 w-6" />}
            trend="+8.2%"
            trendUp={true}
          />
          <StatsCard
            title="Sessions Hosted"
            value={userStats.sessionsHosted.toString()}
            icon={<Mic className="h-6 w-6" />}
            trend="+2"
            trendUp={true}
          />
          <StatsCard
            title="Sessions Attended"
            value={userStats.sessionsAttended.toString()}
            icon={<Users className="h-6 w-6" />}
            trend="+5"
            trendUp={true}
          />
        </div>

        {/* Sessions */}
        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="bg-gray-900/50 border border-gray-800">
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-purple-500">
              Upcoming ({upcomingSessions.length})
            </TabsTrigger>
            <TabsTrigger value="live" className="data-[state=active]:bg-red-500">
              Live ({liveSessions.length})
            </TabsTrigger>
            <TabsTrigger value="past" className="data-[state=active]:bg-gray-600">
              Past ({pastSessions.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingSessions.length > 0 ? (
                upcomingSessions.map((session) => (
                  <SessionCard key={session.id} session={session} />
                ))
              ) : (
                <Card className="bg-gray-900/50 border-gray-800 col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <Clock className="h-12 w-12 text-gray-500 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">
                      No Upcoming Sessions
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Be the first to create a session or check back later
                    </p>
                    <Button
                      onClick={() => setIsCreateModalOpen(true)}
                      className="bg-gradient-to-r from-purple-500 to-blue-500"
                    >
                      Create First Session
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="live">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {liveSessions.length > 0 ? (
                liveSessions.map((session) => (
                  <SessionCard key={session.id} session={session} />
                ))
              ) : (
                <Card className="bg-gray-900/50 border-gray-800 col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <Users className="h-12 w-12 text-gray-500 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">
                      No Live Sessions
                    </h3>
                    <p className="text-gray-500">
                      All sessions are currently offline
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="past">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastSessions.length > 0 ? (
                pastSessions.map((session) => (
                  <SessionCard key={session.id} session={session} />
                ))
              ) : (
                <Card className="bg-gray-900/50 border-gray-800 col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <Mic className="h-12 w-12 text-gray-500 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">
                      No Past Sessions
                    </h3>
                    <p className="text-gray-500">
                      Your session history will appear here
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      <CreateSessionModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSessionCreated={fetchSessions}
      />
      
      <MoonPayWidget
        isOpen={isMoonPayOpen}
        onClose={() => setIsMoonPayOpen(false)}
        walletAddress={address}
      />
    </div>
  );
}