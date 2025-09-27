'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Clock, DollarSign, Mic, ArrowLeft, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useAccount, useReadContract, useWriteContract } from 'wagmi';
import { parseEther, formatEther } from 'viem';
import { SESSION_MANAGER_ABI, SESSION_MANAGER_ADDRESS, ERC20_ABI, USDC_ADDRESS } from '@/lib/contracts/SessionManager';
import { LiveAudioRoom } from '@/components/LiveAudioRoom';
import { ChatRoom } from '@/components/ChatRoom';
import { SuperChatModal } from '@/components/SuperChatModal';
import toast from 'react-hot-toast';

export default function SessionPage() {
  const params = useParams();
  const sessionId = params.id as string;
  const { address, isConnected } = useAccount();
  const [isSuperChatOpen, setIsSuperChatOpen] = useState(false);
  const [hasStaked, setHasStaked] = useState(false);
  const [usdcBalance, setUsdcBalance] = useState('0');
  const [allowance, setAllowance] = useState('0');

  // Fetch session data
  const { data: sessionData, refetch: refetchSession } = useReadContract({
    address: SESSION_MANAGER_ADDRESS,
    abi: SESSION_MANAGER_ABI,
    functionName: 'getSession',
    args: [BigInt(sessionId)],
  });

  // Check if user has staked
  const { data: userStaked } = useReadContract({
    address: SESSION_MANAGER_ADDRESS,
    abi: SESSION_MANAGER_ABI,
    functionName: 'hasUserStaked',
    args: [BigInt(sessionId), address!],
    query: { enabled: !!address },
  });

  // Get USDC balance
  const { data: balance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [address!],
    query: { enabled: !!address },
  });

  // Get USDC allowance
  const { data: usdcAllowance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: [address!, SESSION_MANAGER_ADDRESS],
    query: { enabled: !!address },
  });

  // Contract writes
  const { writeContract: writeApproveUsdc, isPending: isApproving } = useWriteContract();
  const { writeContract: writeStakeToJoin, isPending: isStaking } = useWriteContract();
  const { writeContract: writeStartSession, isPending: isStarting } = useWriteContract();
  const { writeContract: writeEndSession, isPending: isEnding } = useWriteContract();

  useEffect(() => {
    if (userStaked) setHasStaked(userStaked);
    if (balance) setUsdcBalance(formatEther(balance));
    if (usdcAllowance) setAllowance(formatEther(usdcAllowance));
  }, [userStaked, balance, usdcAllowance]);

  if (!sessionData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading session...</p>
        </div>
      </div>
    );
  }

  const [id, speaker, title, description, startTime, endTime, stakeAmount, totalStaked, totalSuperChats, isActive, isEnded, attendeeCount] = sessionData;
  const startDate = new Date(Number(startTime) * 1000);
  const endDate = new Date(Number(endTime) * 1000);
  const isSpeaker = address?.toLowerCase() === speaker.toLowerCase();
  const canStart = isSpeaker && Date.now() >= startDate.getTime() && !isActive && !isEnded;
  const canEnd = isSpeaker && isActive && !isEnded;
  const needsApproval = parseFloat(allowance) < parseFloat(formatEther(stakeAmount));

  const handleApprove = async () => {
    try {
      writeApproveUsdc({
        address: USDC_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [SESSION_MANAGER_ADDRESS, stakeAmount],
      });
      toast.success('USDC approval transaction submitted!');
    } catch (error) {
      console.error('Approval error:', error);
      toast.error('Failed to approve USDC');
    }
  };

  const handleStake = async () => {
    try {
      writeStakeToJoin({
        address: SESSION_MANAGER_ADDRESS,
        abi: SESSION_MANAGER_ABI,
        functionName: 'stakeToJoin',
        args: [BigInt(sessionId)],
      });
      toast.success('Stake transaction submitted!');
    } catch (error) {
      console.error('Staking error:', error);
      toast.error('Failed to stake');
    }
  };

  const handleStartSession = async () => {
    try {
      writeStartSession({
        address: SESSION_MANAGER_ADDRESS,
        abi: SESSION_MANAGER_ABI,
        functionName: 'startSession',
        args: [BigInt(sessionId)],
      });
      toast.success('Start session transaction submitted!');
    } catch (error) {
      console.error('Start session error:', error);
      toast.error('Failed to start session');
    }
  };

  const handleEndSession = async () => {
    try {
      writeEndSession({
        address: SESSION_MANAGER_ADDRESS,
        abi: SESSION_MANAGER_ABI,
        functionName: 'endSession',
        args: [BigInt(sessionId)],
      });
      toast.success('End session transaction submitted!');
    } catch (error) {
      console.error('End session error:', error);
      toast.error('Failed to end session');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-purple-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <h1 className="text-xl font-semibold text-white">Session Details</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Session Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-12 w-12 bg-purple-500">
                      <AvatarFallback className="bg-gradient-to-r from-purple-500 to-blue-500 text-white text-lg">
                        {speaker.slice(2, 4).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-white text-2xl">{title}</CardTitle>
                      <p className="text-gray-400">
                        Speaker: {`${speaker.slice(0, 6)}...${speaker.slice(-4)}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    {isActive && <Badge className="bg-red-500 text-white">🔴 Live</Badge>}
                    {isEnded && <Badge variant="secondary" className="bg-gray-600">Ended</Badge>}
                    {!isActive && !isEnded && <Badge className="bg-blue-500 text-white">Upcoming</Badge>}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-300">{description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center text-gray-400 mb-1">
                      <Clock className="h-4 w-4 mr-1" />
                    </div>
                    <div className="text-white font-medium">
                      {startDate.toLocaleDateString()}
                    </div>
                    <div className="text-gray-500 text-sm">
                      {startDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center text-gray-400 mb-1">
                      <DollarSign className="h-4 w-4" />
                    </div>
                    <div className="text-white font-medium">
                      ${Number(formatEther(stakeAmount)).toFixed(0)}
                    </div>
                    <div className="text-gray-500 text-sm">Stake Amount</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center text-gray-400 mb-1">
                      <Users className="h-4 w-4" />
                    </div>
                    <div className="text-white font-medium">
                      {Number(attendeeCount)}
                    </div>
                    <div className="text-gray-500 text-sm">Attendees</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center text-gray-400 mb-1">
                      <Mic className="h-4 w-4" />
                    </div>
                    <div className="text-white font-medium">
                      ${Number(formatEther(totalStaked + totalSuperChats)).toFixed(0)}
                    </div>
                    <div className="text-gray-500 text-sm">Total Revenue</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  {isSpeaker && canStart && (
                    <Button
                      onClick={handleStartSession}
                      disabled={isStarting}
                      className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                    >
                      {isStarting ? 'Starting...' : 'Start Session'}
                    </Button>
                  )}
                  
                  {isSpeaker && canEnd && (
                    <Button
                      onClick={handleEndSession}
                      disabled={isEnding}
                      variant="destructive"
                    >
                      {isEnding ? 'Ending...' : 'End Session'}
                    </Button>
                  )}

                  {!isSpeaker && !hasStaked && !isEnded && (
                    <>
                      {needsApproval ? (
                        <Button
                          onClick={handleApprove}
                          disabled={isApproving}
                          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                        >
                          {isApproving ? 'Approving...' : 'Approve USDC'}
                        </Button>
                      ) : (
                        <Button
                          onClick={handleStake}
                          disabled={isStaking}
                          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
                        >
                          {isStaking ? 'Staking...' : `Stake $${Number(formatEther(stakeAmount)).toFixed(0)} USDC to Join`}
                        </Button>
                      )}
                    </>
                  )}

                  {hasStaked && isActive && (
                    <Button
                      onClick={() => setIsSuperChatOpen(true)}
                      className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Send Super Chat
                    </Button>
                  )}
                </div>

                {/* Your USDC Balance */}
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-gray-400 text-sm">Your USDC Balance</p>
                  <p className="text-white font-medium text-lg">${parseFloat(usdcBalance).toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>

            {/* Live Audio Room */}
            {isActive && hasStaked && (
              <Card className="bg-gray-900/50 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Mic className="h-5 w-5 mr-2 text-red-500" />
                    Live Audio Room
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <LiveAudioRoom sessionId={sessionId} isSpeaker={isSpeaker} />
                </CardContent>
              </Card>
            )}
          </div>

          {/* Chat Sidebar */}
          <div className="space-y-6">
            <Card className="bg-gray-900/50 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Session Chat</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ChatRoom sessionId={sessionId} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Super Chat Modal */}
      <SuperChatModal
        isOpen={isSuperChatOpen}
        onClose={() => setIsSuperChatOpen(false)}
        sessionId={sessionId}
      />
    </div>
  );
}