'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchAllVillages, type VillagePrediction } from '@/services/api';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import VillageDetailModal from './VillageDetailModal';

export default function VillageGrid() {
    const [selectedVillage, setSelectedVillage] = useState<VillagePrediction | null>(null);

    const { data: villages, isLoading } = useQuery({
        queryKey: ['villages'],
        queryFn: fetchAllVillages,
        refetchInterval: 30000,
    });

    if (isLoading) {
        return (
            <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
                <h2 className="text-lg font-bold text-white mb-4 tracking-wide uppercase">
                    Village Risk Status
                </h2>
                <div className="text-slate-400">Loading villages...</div>
            </div>
        );
    }

    // Show top 10 villages by risk score
    const topVillages = villages?.slice(0, 10) || [];

    return (
        <>
            <div className="glass-panel rounded-xl p-6">
                <h2 className="text-lg font-bold text-white mb-4 tracking-wide uppercase">
                    Village Risk Status
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3">
                    {topVillages.map((village, index) => (
                        <VillageCard
                            key={village.village_id}
                            village={village}
                            index={index}
                            onClick={() => setSelectedVillage(village)}
                        />
                    ))}
                </div>
            </div>

            <VillageDetailModal
                village={selectedVillage}
                isOpen={selectedVillage !== null}
                onClose={() => setSelectedVillage(null)}
            />
        </>
    );
}

function VillageCard({
    village,
    index,
    onClick
}: {
    village: VillagePrediction;
    index: number;
    onClick: () => void;
}) {
    const alertColor =
        village.alert_level === 'critical' ? 'border-red-500 bg-red-500/10' :
            village.alert_level === 'high' ? 'border-orange-500 bg-orange-500/10' :
                village.alert_level === 'medium' ? 'border-yellow-500 bg-yellow-500/10' :
                    village.alert_level === 'low' ? 'border-blue-500 bg-blue-500/10' :
                        'border-slate-700 bg-slate-800/30';

    const textColor =
        village.alert_level === 'critical' ? 'text-red-400' :
            village.alert_level === 'high' ? 'text-orange-400' :
                village.alert_level === 'medium' ? 'text-yellow-400' :
                    village.alert_level === 'low' ? 'text-blue-400' :
                        'text-slate-400';

    return (
        <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={onClick}
            className={`glass-card ${alertColor} border rounded-xl p-4 text-left hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
        >
            <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                    <MapPin className={`w-4 h-4 ${textColor}`} />
                    <h3 className="text-sm font-bold text-white">
                        {village.village_name}
                    </h3>
                </div>
                <div className={`px-2 py-0.5 rounded text-xs font-semibold ${textColor} ${village.alert_level === 'critical' ? 'bg-red-500/20' :
                    village.alert_level === 'high' ? 'bg-orange-500/20' :
                        village.alert_level === 'medium' ? 'bg-yellow-500/20' :
                            'bg-blue-500/20'
                    }`}>
                    {village.alert_level.toUpperCase()}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                    <span className="text-slate-500">Risk:</span>
                    <span className={`ml-1 font-bold ${textColor}`}>
                        {village.risk_score}
                    </span>
                </div>
                <div>
                    <span className="text-slate-500">WQI:</span>
                    <span className="ml-1 font-bold text-cyan-400">
                        {village.water_quality_index}
                    </span>
                </div>
            </div>

            {village.predicted_disease !== 'none' && (
                <div className="mt-2 pt-2 border-t border-slate-700/50">
                    <p className="text-xs text-purple-400">
                        {village.predicted_disease.replace('_', ' ').toUpperCase()}
                    </p>
                </div>
            )}
        </motion.button>
    );
}
