'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function StatsCard({ title, value, icon, trend, trendUp }: StatsCardProps) {
  return (
    <Card className="bg-gray-900/50 border-gray-800 hover:bg-gray-900/70 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-400 mb-1">
              {title}
            </p>
            <p className="text-2xl font-bold text-white">
              {value}
            </p>
            {trend && (
              <div className="flex items-center mt-2">
                {trendUp ? (
                  <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-red-400 mr-1" />
                )}
                <span className={`text-sm ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
                  {trend}
                </span>
              </div>
            )}
          </div>
          <div className="text-purple-400">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}