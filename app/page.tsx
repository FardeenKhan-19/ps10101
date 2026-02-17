'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import Header from '@/components/Header';
import ImpactPanel from '@/components/ImpactPanel';
import RaspberryPiPanel from '@/components/RaspberryPiPanel';
import AlertFeed from '@/components/AlertFeed';
import VillageGrid from '@/components/VillageGrid';

export default function Home() {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  }));
  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen">
        <Header />

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* Impact Stats */}
          <ImpactPanel />

          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Villages */}
            <div className="lg:col-span-2 space-y-6">
              <VillageGrid />
              <RaspberryPiPanel />
            </div>

            {/* Right Column: Alerts */}
            <div className="lg:col-span-1">
              <AlertFeed />
            </div>
          </div>
        </div>
      </main>
    </QueryClientProvider>
  );
}
