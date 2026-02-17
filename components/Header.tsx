'use client';

import { useEffect, useState } from 'react';
import { Activity, Wifi, WifiOff } from 'lucide-react';
import wsService from '@/services/websocket';

export default function Header() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [wsStatus, setWsStatus] = useState<'connected' | 'disconnected' | 'connecting'>('disconnected');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        // Set mounted to true to prevent hydration mismatch
        setIsMounted(true);

        // Update clock every second
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        // WebSocket connection monitoring
        const handleConnection = (data: any) => {
            setWsStatus(data.status === 'connected' ? 'connected' : 'disconnected');
        };

        wsService.on('connection', handleConnection);
        wsService.connect();

        // Check initial status
        setWsStatus(wsService.getConnectionStatus());

        return () => {
            clearInterval(timer);
            wsService.off('connection', handleConnection);
        };
    }, []);

    return (
        <header className="glass-panel sticky top-0 z-50 border-b border-white/10 px-6 py-4 mb-8">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo and Title */}
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
                        <Activity className="w-7 h-7 text-white" strokeWidth={2.5} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">
                            BioGuard AI
                        </h1>
                        <p className="text-xs text-cyan-400 tracking-wide uppercase">
                            Water-Borne Disease Early Warning System
                        </p>
                    </div>
                </div>

                {/* Status Indicators */}
                <div className="flex items-center gap-4">
                    {/* Mock Data Badge */}
                    <div className="px-3 py-1.5 bg-amber-500/20 border border-amber-500/50 rounded-md">
                        <span className="text-xs font-semibold text-amber-400 tracking-wide uppercase">
                            MOCK DATA (Pi Ready)
                        </span>
                    </div>

                    {/* WebSocket Status */}
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md border ${wsStatus === 'connected'
                        ? 'bg-green-500/20 border-green-500/50'
                        : 'bg-red-500/20 border-red-500/50'
                        }`}>
                        {wsStatus === 'connected' ? (
                            <>
                                <Wifi className="w-4 h-4 text-green-400" />
                                <span className="text-xs font-semibold text-green-400 tracking-wide uppercase">
                                    🟢 LIVE
                                </span>
                            </>
                        ) : (
                            <>
                                <WifiOff className="w-4 h-4 text-red-400" />
                                <span className="text-xs font-semibold text-red-400 tracking-wide uppercase">
                                    🔴 OFFLINE
                                </span>
                            </>
                        )}
                    </div>

                    {/* Live Clock */}
                    <div className="px-3 py-1.5 bg-slate-800/50 border border-slate-700 rounded-md">
                        <span className="text-sm font-mono text-cyan-400">
                            {isMounted ? currentTime.toLocaleTimeString('en-US', {
                                hour12: false,
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit'
                            }) : '--:--:--'}
                        </span>
                    </div>
                </div>
            </div>
        </header>
    );
}
