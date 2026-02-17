'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';
import { type VillagePrediction } from '@/services/api';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface VillageDetailModalProps {
    village: VillagePrediction | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function VillageDetailModal({ village, isOpen, onClose }: VillageDetailModalProps) {
    if (!village) return null;

    const riskData = [
        { name: 'Risk', value: village.risk_score },
        { name: 'Safe', value: 100 - village.risk_score },
    ];

    const COLORS = ['#ff2d55', '#1e293b'];

    const TrendIcon = village.trend === 'worsening'
        ? TrendingUp
        : village.trend === 'improving'
            ? TrendingDown
            : Minus;

    const trendColor = village.trend === 'worsening'
        ? 'text-red-400'
        : village.trend === 'improving'
            ? 'text-green-400'
            : 'text-slate-400';

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-slate-900/95 backdrop-blur-xl border-l border-white/10 shadow-2xl z-50 overflow-y-auto"
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-slate-900/80 backdrop-blur-md border-b border-white/10 p-6 z-10">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-1">
                                        {village.village_name}
                                    </h2>
                                    <p className="text-sm text-cyan-400 tracking-wide uppercase">
                                        {village.village_id}
                                    </p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                                >
                                    <X className="w-6 h-6 text-slate-400" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            {/* Risk Score Gauge */}
                            <div className="glass-card rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 tracking-wide uppercase">
                                    Risk Assessment
                                </h3>

                                <div className="flex items-center justify-center">
                                    <div className="relative">
                                        <ResponsiveContainer width={200} height={200}>
                                            <PieChart>
                                                <Pie
                                                    data={riskData}
                                                    cx={100}
                                                    cy={100}
                                                    startAngle={180}
                                                    endAngle={0}
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    paddingAngle={0}
                                                    dataKey="value"
                                                >
                                                    {riskData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                                                    ))}
                                                </Pie>
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                                            <div className="text-4xl font-bold text-red-400">
                                                {village.risk_score}
                                            </div>
                                            <div className="text-xs text-slate-400 uppercase tracking-wide">
                                                Risk Score
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-6">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-cyan-400">
                                            {village.confidence_percent}%
                                        </div>
                                        <div className="text-xs text-slate-400 uppercase">
                                            Confidence
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-amber-400">
                                            {village.water_quality_index}
                                        </div>
                                        <div className="text-xs text-slate-400 uppercase">
                                            WQI
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Prediction Details */}
                            <div className="glass-card rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 tracking-wide uppercase">
                                    Prediction Details
                                </h3>

                                <div className="space-y-3">
                                    <DetailRow
                                        label="Alert Level"
                                        value={village.alert_level.toUpperCase()}
                                        valueColor={
                                            village.alert_level === 'critical' ? 'text-red-400' :
                                                village.alert_level === 'high' ? 'text-orange-400' :
                                                    village.alert_level === 'medium' ? 'text-yellow-400' :
                                                        'text-green-400'
                                        }
                                    />
                                    <DetailRow
                                        label="Predicted Disease"
                                        value={village.predicted_disease.replace('_', ' ').toUpperCase()}
                                        valueColor="text-purple-400"
                                    />
                                    <DetailRow
                                        label="Cases (Next 7 Days)"
                                        value={village.cases_predicted_next_7_days.toString()}
                                        valueColor="text-amber-400"
                                    />
                                    <DetailRow
                                        label="Trend"
                                        value={
                                            <div className={`flex items-center gap-2 ${trendColor}`}>
                                                <TrendIcon className="w-4 h-4" />
                                                {village.trend.toUpperCase()}
                                            </div>
                                        }
                                    />
                                </div>
                            </div>

                            {/* Top Risk Factors (SHAP) */}
                            <div className="glass-card rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 tracking-wide uppercase flex items-center gap-2">
                                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                                    Top Risk Factors (SHAP)
                                </h3>

                                <div className="space-y-3">
                                    {village.top_risk_factors.map((factor, index) => (
                                        <div key={index} className="bg-slate-900/30 border border-white/5 rounded-lg p-3">
                                            <div className="flex items-center justify-between mb-2">
                                                <span className="text-sm font-semibold text-white">
                                                    {factor.feature}
                                                </span>
                                                <span className="text-sm font-mono text-cyan-400">
                                                    Impact: {factor.impact.toFixed(2)}
                                                </span>
                                            </div>
                                            <div className="w-full bg-slate-800 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full"
                                                    style={{ width: `${Math.min(factor.impact * 100, 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Recommended Actions */}
                            <div className="glass-card rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 tracking-wide uppercase">
                                    Recommended Actions
                                </h3>

                                <div className="space-y-2">
                                    {village.recommended_actions.map((action, index) => (
                                        <div key={index} className="flex items-start gap-3 text-sm text-slate-300">
                                            <div className="w-6 h-6 bg-cyan-500/20 border border-cyan-500/50 rounded flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <span className="text-xs font-bold text-cyan-400">
                                                    {index + 1}
                                                </span>
                                            </div>
                                            <span>{action}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function DetailRow({
    label,
    value,
    valueColor = 'text-white'
}: {
    label: string;
    value: React.ReactNode;
    valueColor?: string;
}) {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">{label}:</span>
            <span className={`font-semibold ${valueColor}`}>
                {value}
            </span>
        </div>
    );
}
