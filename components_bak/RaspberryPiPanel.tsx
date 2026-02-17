'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchPiDevices, type PiDevice } from '@/services/api';
import { Cpu, Droplet, Thermometer, Activity, Zap, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RaspberryPiPanel() {
    const { data: devices, isLoading } = useQuery({
        queryKey: ['piDevices'],
        queryFn: fetchPiDevices,
        refetchInterval: 5000,
    });

    if (isLoading) {
        return (
            <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-6">
                <h2 className="text-lg font-bold text-white mb-4 tracking-wide uppercase">
                    Raspberry Pi 5 Devices
                </h2>
                <div className="text-slate-400">Loading devices...</div>
            </div>
        );
    }

    return (
        <div className="glass-panel rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-white tracking-wide uppercase">
                    Raspberry Pi 5 Devices
                </h2>
                <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded-md">
                    <span className="text-xs font-semibold text-purple-400 tracking-wide uppercase">
                        16GB RAM | 6 Sensors
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {devices?.map((device, index) => (
                    <DeviceCard key={device.device_id} device={device} index={index} />
                ))}
            </div>
        </div>
    );
}

function DeviceCard({ device, index }: { device: PiDevice; index: number }) {
    const isWarning = device.status === 'warning';
    const isOffline = device.status === 'offline';
    const isHealthy = device.status === 'healthy';

    const statusColor = isOffline
        ? 'text-slate-500'
        : isWarning
            ? 'text-amber-400'
            : 'text-green-400';

    const borderColor = isOffline
        ? 'border-slate-700'
        : isWarning
            ? 'border-amber-500/50'
            : 'border-green-500/50';

    const bgColor = isOffline
        ? 'bg-slate-800/30'
        : isWarning
            ? 'bg-amber-500/10'
            : 'bg-green-500/10';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card ${borderColor} rounded-xl p-4 relative overflow-hidden`}
        >
            {/* Warning Animation for Device 2 */}
            {isWarning && (
                <motion.div
                    className="absolute inset-0 border-2 border-red-500/50 rounded-lg"
                    animate={{
                        opacity: [0.3, 0.8, 0.3],
                        scale: [1, 1.02, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            )}

            {/* Device Header */}
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h3 className="text-sm font-bold text-white font-mono">
                        {device.device_id}
                    </h3>
                    <p className="text-xs text-slate-400">{device.village_name}</p>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-semibold ${statusColor} ${isOffline ? 'bg-slate-700/50' : isWarning ? 'bg-amber-500/20' : 'bg-green-500/20'
                    }`}>
                    {device.status?.toUpperCase() || 'UNKNOWN'}
                </div>
            </div>

            {/* Sensor Readings */}
            {!isOffline && device.latest_reading && (
                <div className="space-y-2 mb-3">
                    <SensorReading
                        icon={<Droplet className="w-3.5 h-3.5" />}
                        label="pH Level"
                        value={device.latest_reading.ph_level?.toFixed(2) ?? '--'}
                        normal={device.latest_reading.ph_level ? (device.latest_reading.ph_level >= 6.5 && device.latest_reading.ph_level <= 8.5) : false}
                    />
                    <SensorReading
                        icon={<Activity className="w-3.5 h-3.5" />}
                        label="Turbidity"
                        value={device.latest_reading.turbidity_ntu ? `${device.latest_reading.turbidity_ntu.toFixed(1)} NTU` : '-- NTU'}
                        normal={device.latest_reading.turbidity_ntu ? device.latest_reading.turbidity_ntu < 5 : false}
                        warning={device.latest_reading.turbidity_ntu ? device.latest_reading.turbidity_ntu >= 5 : false}
                    />
                    <SensorReading
                        icon={<Thermometer className="w-3.5 h-3.5" />}
                        label="Temp"
                        value={device.latest_reading.temperature_celsius ? `${device.latest_reading.temperature_celsius.toFixed(1)}°C` : '--°C'}
                        normal={true}
                    />
                </div>
            )}

            {isOffline && (
                <div className="py-6 text-center">
                    <AlertTriangle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-xs text-slate-500">Device Offline</p>
                </div>
            )}

            {/* Device Stats */}
            {!isOffline && (
                <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-700/50">
                    <div className="flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-xs text-slate-300">
                            {device.cpu_temp_celsius?.toFixed(0) ?? '--'}°C
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-yellow-400" />
                        <span className="text-xs text-slate-300">
                            {device.solar_voltage?.toFixed(1) ?? '--'}V
                        </span>
                    </div>
                </div>
            )}
        </motion.div>
    );
}

function SensorReading({
    icon,
    label,
    value,
    normal = true,
    warning = false
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
    normal?: boolean;
    warning?: boolean;
}) {
    const textColor = warning ? 'text-red-400' : normal ? 'text-green-400' : 'text-amber-400';

    return (
        <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-1.5 text-slate-400">
                {icon}
                <span>{label}</span>
            </div>
            <motion.span
                className={`font-mono font-semibold ${textColor}`}
                animate={warning ? {
                    scale: [1, 1.1, 1],
                    color: ['#f87171', '#dc2626', '#f87171']
                } : {}}
                transition={warning ? {
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                } : {}}
            >
                {value}
            </motion.span>
        </div>
    );
}
