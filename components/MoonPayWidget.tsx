'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface MoonPayWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  walletAddress?: string;
}

export function MoonPayWidget({ isOpen, onClose, walletAddress }: MoonPayWidgetProps) {
  const [widgetUrl, setWidgetUrl] = useState('');

  useEffect(() => {
    if (isOpen && walletAddress) {
      const baseUrl = 'https://buy-sandbox.moonpay.com';
      const params = new URLSearchParams({
        apiKey: process.env.NEXT_PUBLIC_MOONPAY_API_KEY || 'pk_test_123',
        currencyCode: 'USDC_POLYGON',
        walletAddress: walletAddress,
        colorCode: '#8B5CF6',
        theme: 'dark',
        showWalletAddressForm: 'true',
      });

      setWidgetUrl(`${baseUrl}?${params.toString()}`);
    }
  }, [isOpen, walletAddress]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-4xl h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Buy USDC with MoonPay
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 rounded-lg overflow-hidden">
          {widgetUrl && (
            <iframe
              src={widgetUrl}
              width="100%"
              height="100%"
              className="border-0 rounded-lg"
              title="MoonPay Widget"
              allow="accelerometer; autoplay; camera; gyroscope; payment"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}