'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchActiveAlerts, type Alert } from '@/services/api';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AlertFeed() {
    const { data: alerts } = useQuery({
        queryKey: ['activeAlerts'],
        queryFn: fetchActiveAlerts,
        refetchInterval: 5000,
    });

    return (
        <div className="glass-panel rounded-xl p-6 h-full">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-white tracking-wide uppercase">
                    Active Alerts
                </h2>
                <div className="px-3 py-1 bg-red-500/20 border border-red-500/50 rounded-md">
                    <span className="text-xs font-semibold text-red-400 tracking-wide">
                        {alerts?.length || 0} ACTIVE
                    </span>
                </div>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                <AnimatePresence>
                    {alerts && alerts.length > 0 ? (
                        alerts.map((alert, index) => (
                            <AlertCard key={`${alert.id}-${index}`} alert={alert} index={index} />
                        ))
                    ) : (
                        <div className="text-center py-12 text-slate-500">
                            <Info className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p className="text-sm">No active alerts</p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function AlertCard({ alert, index }: { alert: Alert; index: number }) {
    const isCritical = alert.alert_level === 'critical';
    const isHigh = alert.alert_level === 'high';
    const isMedium = alert.alert_level === 'medium';

    const borderColor = isCritical
        ? 'border-red-500'
        : isHigh
            ? 'border-orange-500'
            : isMedium
                ? 'border-yellow-500'
                : 'border-blue-500';

    const bgColor = isCritical
        ? 'bg-red-500/10'
        : isHigh
            ? 'bg-orange-500/10'
            : isMedium
                ? 'bg-yellow-500/10'
                : 'bg-blue-500/10';

    const textColor = isCritical
        ? 'text-red-400'
        : isHigh
            ? 'text-orange-400'
            : isMedium
                ? 'text-yellow-400'
                : 'text-blue-400';

    const Icon = isCritical || isHigh ? AlertTriangle : AlertCircle;

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: index * 0.05 }}
            className={`glass-card ${borderColor} border-l-4 rounded-xl p-4 relative overflow-hidden hover:bg-slate-800/60`}
        >
            {/* Critical Alert Pulse Animation */}
            {isCritical && (
                <motion.div
                    className="absolute inset-0 border-2 border-red-500 rounded-lg"
                    animate={{
                        opacity: [0.5, 1, 0.5],
                        boxShadow: [
                            '0 0 10px rgba(239, 68, 68, 0.5)',
                            '0 0 20px rgba(239, 68, 68, 0.8)',
                            '0 0 10px rgba(239, 68, 68, 0.5)',
                        ],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            )}

            <div className="relative z-10">
                {/* Alert Header */}
                <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <Icon className={`w-5 h-5 ${textColor}`} />
                        <div>
                            <h3 className="text-sm font-bold text-white">
                                {alert.village_name}
                            </h3>
                            <p className="text-xs text-slate-400">
                                {alert.disease_type?.replace('_', ' ').toUpperCase() || 'UNKNOWN'}
                            </p>
                        </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-semibold ${textColor} ${isCritical ? 'bg-red-500/20' : isHigh ? 'bg-orange-500/20' : 'bg-yellow-500/20'
                        }`}>
                        {alert.alert_level?.toUpperCase() || 'UNKNOWN'}
                    </div>
                </div>

                {/* Alert Details */}
                <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                    <div>
                        <span className="text-slate-500">Risk Score:</span>
                        <span className={`ml-2 font-bold ${textColor}`}>
                            {alert.risk_score}
                        </span>
                    </div>
                    <div>
                        <span className="text-slate-500">Confidence:</span>
                        <span className={`ml-2 font-bold ${textColor}`}>
                            {alert.confidence}%
                        </span>
                    </div>
                </div>

                {/* Timestamp */}
                <div className="text-xs text-slate-500">
                    {new Date(alert.timestamp).toLocaleString()}
                </div>

                {/* Top Recommended Action */}
                {alert.recommended_actions && alert.recommended_actions.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-700/50">
                        <p className="text-xs text-slate-300">
                            {alert.recommended_actions[0]}
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
