'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useWriteContract } from 'wagmi';
import { parseEther } from 'viem';
import { SESSION_MANAGER_ABI, SESSION_MANAGER_ADDRESS } from '@/lib/contracts/SessionManager';
import toast from 'react-hot-toast';

interface SuperChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessionId: string;
}

export function SuperChatModal({ isOpen, onClose, sessionId }: SuperChatModalProps) {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const { writeContract: sendSuperChat, isPending: isLoading } = useWriteContract();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !message.trim()) {
      toast.error('Please enter both amount and message');
      return;
    }

    try {
      const amountWei = parseEther(amount);
      
      sendSuperChat({
        address: SESSION_MANAGER_ADDRESS,
        abi: SESSION_MANAGER_ABI,
        functionName: 'sendSuperChat',
        args: [BigInt(sessionId), amountWei, message],
      });

      toast.success('Super Chat transaction submitted!');
      setAmount('');
      setMessage('');
      onClose();
    } catch (error) {
      console.error('Error sending Super Chat:', error);
      toast.error('Failed to send Super Chat');
    }
  };

  const presetAmounts = ['1', '5', '10', '25', '50'];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-800 text-white">
        <DialogHeader>
          <DialogTitle className="text-xl bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
            Send Super Chat
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="amount">Amount (USDC) *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="bg-gray-800 border-gray-700"
              required
            />
            
            {/* Preset amounts */}
            <div className="flex space-x-2 mt-2">
              {presetAmounts.map((preset) => (
                <Button
                  key={preset}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setAmount(preset)}
                  className="border-gray-600 text-gray-400 hover:bg-purple-500 hover:text-white"
                >
                  ${preset}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message to the speaker..."
              className="bg-gray-800 border-gray-700"
              rows={3}
              required
            />
          </div>

          {amount && (
            <div className="bg-gray-800 rounded-lg p-4">
              <p className="text-sm text-gray-400 mb-1">Preview</p>
              <div className="bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-500/30 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-pink-400 font-semibold">${amount} Super Chat</span>
                  <span className="text-xs text-gray-400">You</span>
                </div>
                <p className="text-white text-sm">{message}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-gray-600"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !amount || !message.trim()}
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
            >
              {isLoading ? 'Sending...' : `Send $${amount || '0'} Super Chat`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}