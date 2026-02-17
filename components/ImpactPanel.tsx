'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchSummaryStats } from '@/services/api';
import { Users, Activity, IndianRupee, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function ImpactPanel() {
    const { data: stats } = useQuery({
        queryKey: ['summaryStats'],
        queryFn: fetchSummaryStats,
        refetchInterval: 10000,
    });

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
                icon={<Users className="w-6 h-6" />}
                label="Villages Monitored"
                value={stats?.total_villages || 0}
                color="cyan"
            />
            <StatCard
                icon={<Activity className="w-6 h-6" />}
                label="Pi Devices Online"
                value={`${stats?.pi_devices_online || 0}/${stats?.pi_devices_total || 0}`}
                color="green"
            />
            <StatCard
                icon={<Shield className="w-6 h-6" />}
                label="Cases Prevented"
                value={stats?.cases_prevented_this_month || 0}
                color="purple"
            />
            <StatCard
                icon={<IndianRupee className="w-6 h-6" />}
                label="Cost Savings"
                value={`₹${stats?.cost_savings_lakhs || 0}L`}
                color="amber"
            />
        </div>
    );
}

function StatCard({
    icon,
    label,
    value,
    color
}: {
    icon: React.ReactNode;
    label: string;
    value: string | number;
    color: 'cyan' | 'green' | 'purple' | 'amber';
}) {
    const [displayValue, setDisplayValue] = useState(0);

    const colorClasses = {
        cyan: 'from-cyan-500 to-blue-600 shadow-cyan-500/50',
        green: 'from-green-500 to-emerald-600 shadow-green-500/50',
        purple: 'from-purple-500 to-pink-600 shadow-purple-500/50',
        amber: 'from-amber-500 to-orange-600 shadow-amber-500/50',
    };

    const textColorClasses = {
        cyan: 'text-cyan-400',
        green: 'text-green-400',
        purple: 'text-purple-400',
        amber: 'text-amber-400',
    };

    useEffect(() => {
        // Animate counter from 0 to value
        const numericValue = typeof value === 'string'
            ? parseInt(value.replace(/[^0-9]/g, '')) || 0
            : value;

        let start = 0;
        const duration = 1500;
        const increment = numericValue / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= numericValue) {
                setDisplayValue(numericValue);
                clearInterval(timer);
            } else {
                setDisplayValue(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [value]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-card rounded-xl p-5 relative overflow-hidden group"
        >
            {/* Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${colorClasses[color]} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${colorClasses[color]} rounded-lg flex items-center justify-center shadow-lg`}>
                        {icon}
                    </div>
                </div>

                <div className="space-y-1">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className={`text-3xl font-bold ${textColorClasses[color]} font-mono`}
                    >
                        {typeof value === 'string' && value.includes('₹')
                            ? `₹${displayValue}L`
                            : typeof value === 'string' && value.includes('/')
                                ? value
                                : displayValue
                        }
                    </motion.div>
                    <p className="text-sm text-slate-400 tracking-wide uppercase">
                        {label}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
